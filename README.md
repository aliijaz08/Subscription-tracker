# Subscription Tracker

A subscription management system with automated email reminders.

## Features

- User authentication (JWT)
- Subscription CRUD operations
- Automated email reminders
- MongoDB database
- QStash workflow scheduling
- Email notifications with Nodemailer

## Tech Stack

- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Nodemailer (Gmail)
- Upstash QStash
- Arcjet Security

## Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/subscription-tracker.git
cd subscription-tracker
```

2. Install dependencies
```bash
npm install
```

3. Create `Server/.env.development.local` with your credentials (see `.env.example`)

4. Run development server
```bash
npm run dev
```

## API Endpoints

- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/subscriptions` - Get all subscriptions
- `POST /api/v1/subscriptions` - Create subscription
- `POST /api/notifications/send` - Send reminder email

## Author

Ali Ijaz