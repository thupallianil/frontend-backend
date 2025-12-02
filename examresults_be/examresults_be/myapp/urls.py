from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'products', views.ProductViewSet, basename='product')
router.register(r'cart-items', views.CartItemViewSet, basename='cartitem')
router.register(r'orders', views.OrderViewSet, basename='order')

urlpatterns = [
    path('api/', include(router.urls)),
    path('api/result/<str:hallticket>/', views.result_by_hallticket),
    path('api/auth/login/', views.login_view, name='api-login'),
    path('api/auth/register/', views.RegisterView.as_view(), name='api-register'),
]
