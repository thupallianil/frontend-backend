# Examresults BE (modified for E-commerce API)

This Django project was extended to serve a simple e-commerce API used by the frontend in `E-commerce flipcart`.

Quick start (Windows PowerShell):

```powershell
cd "c:\Users\Gutha Gowthami\Desktop\frnotend&backend\examresults_be\examresults_be"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install django django-cors-headers djangorestframework djangorestframework-authtoken
python manage.py makemigrations
python manage.py migrate
# load sample products from myapp/products.json
python manage.py load_products
python manage.py runserver
```

API endpoints (after server running):

- `GET /api/products/` — list products
- `GET /api/products/<id>/` — product detail
- `POST /api/auth/register/` — register: `{username,email,password}` returns token
- `POST /api/auth/login/` — login: `{username,password}` returns token
- `GET/POST/PATCH/DELETE /api/cart-items/` — manage cart items (authenticated)
- `GET/POST /api/orders/` — list and create orders (authenticated)

Run tests:

```powershell
.\.venv\Scripts\Activate.ps1
python manage.py test
```

Notes
- Frontend expects the dev server at `http://localhost:5173` (Vite). CORS is configured for that origin.
- The frontend `E-commerce flipcart/src/context/AuthContext.jsx` and `CartContext.jsx` were updated to use these API endpoints when a user is authenticated.
