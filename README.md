# DineCentral

Multi-tenant restaurant booking and table-management SaaS starter structure.

## Architecture
- `frontend/`: independently deployable static HTML/CSS/JavaScript client.
- `backend/`: FastAPI REST API, SQLAlchemy models, services and repositories.
- `tests/`: unit, API, integration and security test locations.
- `infra/`: Terraform infrastructure starter.
- `.github/workflows/`: CI workflow starter.

## Important
This is a **project scaffold**, not a completed application. It gives you a consistent
directory layout, page inventory, starter configuration and implementation placeholders.
You must implement and test the business logic before treating any feature as production-ready.

## Frontend pages

### Public/customer
- `index.html` – landing page
- `auth/login.html`, `auth/register.html`
- `customer/restaurants.html` – restaurant discovery
- `customer/restaurant-detail.html` – restaurant details
- `customer/booking.html` – reservation creation
- `customer/my-bookings.html` – booking history and management
- `customer/profile.html` – customer profile

### Restaurant owner/staff
- `restaurant/onboarding.html` – create a restaurant
- `restaurant/dashboard.html`
- `restaurant/reservations.html`
- `restaurant/tables.html`
- `restaurant/hours.html`
- `restaurant/staff.html`
- `restaurant/settings.html`
- `restaurant/analytics.html`

### Platform administrator
- `platform/dashboard.html`
- `platform/restaurants.html`
- `platform/users.html`

## Getting started

### Backend
1. Create a virtual environment.
2. Install dependencies: `pip install -r backend/requirements.txt`
3. Copy `backend/.env.example` to `backend/.env` and configure PostgreSQL.
4. Run migrations after creating them: `alembic upgrade head`
5. Start API: `uvicorn app.main:app --reload --app-dir backend`
6. API docs: `http://127.0.0.1:8000/docs`

The initial API includes a health endpoint only. Implement the remaining routers and services
in the marked locations.

### Frontend
Serve `frontend/` through a local static server (for example `python -m http.server 5500`
from the frontend directory). Set `API_BASE_URL` in `frontend/assets/js/config.js`.

Do not open pages directly with `file://`; use a local HTTP server.

### Tests
Run `pytest backend/tests -q` from the repository root after installing backend requirements.
Add test coverage for tenant isolation, booking overlap, permissions, validation and concurrency.

## Core multi-tenant rules
1. Users are global identities; restaurant-specific roles belong in `restaurant_memberships`.
2. Every restaurant-owned record must be scoped by `restaurant_id`.
3. Never trust a `restaurant_id` supplied by the browser without checking membership/permission.
4. Customers may only view/change their own bookings.
5. Platform-admin permissions must be separate from restaurant membership roles.
6. Store timestamps in UTC; use each restaurant's IANA timezone for local scheduling.
7. Prevent booking conflicts at database level, not only in frontend/Python checks.

## Suggested implementation order
1. Configuration, database session, SQLAlchemy base and Alembic.
2. User, restaurant, membership and table models.
3. Authentication and tenant-scoped dependencies.
4. Availability and booking services with database constraints.
5. CRUD routers and API tests.
6. Frontend API client, authentication and role-specific pages.
7. Email notifications, analytics and platform administration.
8. CI/CD, Terraform and deployment smoke tests.

## Security
- Never commit `.env`, secrets, production credentials or real customer data.
- Use HTTPS in deployment.
- Prefer GitHub Actions OIDC for AWS rather than long-lived AWS access keys.
- Use secure, HttpOnly cookies or carefully designed token storage; do not casually store
  long-lived JWTs in localStorage.
- Review CORS, CSRF implications, rate limiting, password hashing and tenant isolation.
# DineCentral
