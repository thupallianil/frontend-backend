import json
import os
from django.core.management.base import BaseCommand
from myapp.models import Product


class Command(BaseCommand):
    help = 'Load products from products.json into the Product model'

    def handle(self, *args, **options):
        base = os.path.dirname(os.path.dirname(__file__))
        path = os.path.join(base, 'products.json')
        if not os.path.exists(path):
            self.stdout.write(self.style.ERROR(f'products.json not found at {path}'))
            return
        with open(path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        created = 0
        for item in data:
            p, _ = Product.objects.update_or_create(
                title=item.get('title')[:200],
                defaults={
                    'price': item.get('price') or 0,
                    'description': item.get('description', ''),
                    'category': item.get('category', ''),
                    'image': item.get('image', ''),
                    'rating_rate': item.get('rating', {}).get('rate', 0.0),
                    'rating_count': item.get('rating', {}).get('count', 0),
                }
            )
            created += 1
        self.stdout.write(self.style.SUCCESS(f'Loaded/updated {created} products'))
