# Car Rental System Backend

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in credentials (see comments for test/demo keys).
3. Start MongoDB (local or Atlas).
4. `npm start` to run the backend.
5. `node src/seed/seedAdmin.js` to seed default admin.
6. Access Swagger docs at `/api/docs`.

## Deployment

- Frontend is Vercel-ready.
- Backend deploy to Railway or Render.
- Stripe, SendGrid, Cloudinary: use test/demo keys in development, see `.env.example` for where to put live keys for production.

## Features

- Auth (register, login, JWT, email verification, password reset)
- Roles (Customer, Agent, Admin; RBAC middleware)
- Vehicle, location, booking, payment, maintenance management
- Stripe payments (booking not confirmed until paid)
- Email notifications (mock in dev, SendGrid setup for prod)
- Cloudinary image upload (demo in dev, docs for prod)
- Swagger API docs
- Seed script for admin

## Essential Notes

- Admin seeding for dev; secure admin creation for prod.
- Booking is only confirmed after Stripe payment.
- All credentials are set in `.env`.
- See API docs for endpoint details.