from django.urls import reverse
from rest_framework.test import APITestCase
from django.contrib.auth.models import User
from .models import Product, Cart, CartItem, Order


class CartOrderFlowTests(APITestCase):
	def setUp(self):
		self.user = User.objects.create_user(username='alice', password='password123')
		# create a product
		self.product = Product.objects.create(title='Test Item', price=9.99, description='x', category='test')

	def authenticate(self):
		resp = self.client.post('/api/auth/login/', {'username': 'alice', 'password': 'password123'}, format='json')
		self.assertEqual(resp.status_code, 200)
		token = resp.data.get('token')
		self.client.credentials(HTTP_AUTHORIZATION=f'Token {token}')

	def test_add_cart_and_create_order(self):
		# login
		self.authenticate()

		# add item to cart
		resp = self.client.post('/api/cart-items/', {'product': self.product.id, 'quantity': 2}, format='json')
		self.assertIn(resp.status_code, (200,201))

		# create order
		resp = self.client.post('/api/orders/', {}, format='json')
		self.assertEqual(resp.status_code, 201)
		data = resp.data
		self.assertEqual(data['total'], '19.98')  # Decimal serialized as string

		# cart should be empty now
		resp = self.client.get('/api/cart-items/')
		self.assertEqual(resp.status_code, 200)
		self.assertEqual(len(resp.data), 0)

