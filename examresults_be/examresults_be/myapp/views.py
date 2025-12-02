import os
import json
from django.http import JsonResponse, Http404
from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework.authtoken.models import Token

from .models import Product, Cart, CartItem, Order, OrderItem
from .serializers import ProductSerializer, UserSerializer


def _load_json_file(filename):
	base = os.path.dirname(__file__)
	path = os.path.join(base, filename)
	if not os.path.exists(path):
		return []
	with open(path, 'r', encoding='utf-8') as f:
		return json.load(f)


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
	"""Read-only viewset for products backed by the Product model."""
	queryset = Product.objects.all().order_by('id')
	serializer_class = ProductSerializer


class CartItemViewSet(viewsets.ModelViewSet):
	"""Manage cart items for authenticated users."""
	serializer_class = None

	def get_serializer_class(self):
		from .serializers import CartItemSerializer
		return CartItemSerializer

	def get_queryset(self):
		user = self.request.user
		if not user.is_authenticated:
			return CartItem.objects.none()
		cart, _ = Cart.objects.get_or_create(user=user)
		return CartItem.objects.filter(cart=cart).select_related('product')

	def perform_create(self, serializer):
		user = self.request.user
		cart, _ = Cart.objects.get_or_create(user=user)
		product_id = self.request.data.get('product')
		qty = int(self.request.data.get('quantity', 1))
		product = Product.objects.get(pk=product_id)
		obj, created = CartItem.objects.get_or_create(cart=cart, product=product, defaults={'quantity': qty})
		if not created:
			obj.quantity = max(1, obj.quantity + qty)
			obj.save()
		serializer.instance = obj

	def perform_update(self, serializer):
		serializer.save()


from rest_framework.permissions import IsAuthenticated


class OrderViewSet(viewsets.ModelViewSet):
	serializer_class = None
	permission_classes = (IsAuthenticated,)

	def get_serializer_class(self):
		from .serializers import OrderSerializer
		return OrderSerializer

	def get_queryset(self):
		return Order.objects.filter(user=self.request.user).order_by('-created_at')

	def create(self, request, *args, **kwargs):
		user = request.user
		cart, _ = Cart.objects.get_or_create(user=user)
		items = list(cart.items.select_related('product'))
		if not items:
			return Response({'error': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)
		total = sum(item.product.price * item.quantity for item in items)
		order = Order.objects.create(user=user, total=total)
		for item in items:
			OrderItem.objects.create(
				order=order,
				product=item.product,
				title=item.product.title,
				price=item.product.price,
				quantity=item.quantity,
			)
		# clear cart
		cart.items.all().delete()
		serializer = self.get_serializer(order)
		return Response(serializer.data, status=status.HTTP_201_CREATED)


class RegisterView(APIView):
	permission_classes = (AllowAny,)

	def post(self, request):
		username = request.data.get('username')
		email = request.data.get('email')
		password = request.data.get('password')
		if not username or not password:
			return Response({'error': 'username and password required'}, status=status.HTTP_400_BAD_REQUEST)
		if User.objects.filter(username=username).exists():
			return Response({'error': 'username already exists'}, status=status.HTTP_400_BAD_REQUEST)
		user = User.objects.create_user(username=username, email=email, password=password)
		token, _ = Token.objects.get_or_create(user=user)
		return Response({'token': token.key, 'user': UserSerializer(user).data})


@api_view(['POST'])
@permission_classes((AllowAny,))
def login_view(request):
	username = request.data.get('username')
	password = request.data.get('password')
	user = authenticate(username=username, password=password)
	if user is None:
		return Response({'error': 'invalid credentials'}, status=status.HTTP_400_BAD_REQUEST)
	token, _ = Token.objects.get_or_create(user=user)
	return Response({'token': token.key, 'user': UserSerializer(user).data})


def result_by_hallticket(request, hallticket):
	"""Return a student's exam result by hallticket (from results_data.json)."""
	results = _load_json_file('results_data.json')
	# results_data.json expected to be a list of dicts with 'hallticket'
	for r in results:
		if r.get('hallticket') == hallticket:
			return JsonResponse(r, safe=False)
	raise Http404('Result not found')


