# myapp/models.py
from django.db import models

class Result(models.Model):
    hallticket = models.CharField(max_length=10, unique=True)
    name = models.CharField(max_length=100)
    english = models.IntegerField()
    maths = models.IntegerField()
    physics = models.IntegerField()
    chemistry = models.IntegerField()
    computer = models.IntegerField()

    @property
    def total(self):
        return self.english + self.maths + self.physics + self.chemistry + self.computer

    @property
    def max_total(self):
        return 500  # each subject max 100

    @property
    def percentage(self):
        return (self.total / self.max_total) * 100

    @property
    def passed(self):
        return all(mark >= 35 for mark in [self.english, self.maths, self.physics, self.chemistry, self.computer])


class Product(models.Model):
    title = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True)
    category = models.CharField(max_length=100, blank=True)
    image = models.URLField(blank=True)
    rating_rate = models.FloatField(default=0.0)
    rating_count = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.title} (${self.price})"


from django.conf import settings


class Cart(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='cart')

    def __str__(self):
        return f"Cart(user={self.user.username})"


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        unique_together = ('cart', 'product')

    def __str__(self):
        return f"{self.product.title} x{self.quantity}"


class Order(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='orders')
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order(id={self.id}, user={self.user.username}, total={self.total})"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    title = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.title} x{self.quantity}"
