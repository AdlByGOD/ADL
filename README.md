# ADL - Car Detailing Website

A modern, full-stack car detailing company website built with Next.js, TypeScript, and M-Pesa integration.

## Features

✨ **Core Features:**
- User authentication with JWT
- Client profiles with phone and email storage
- Service listings with pricing
- Before & after photo galleries
- Appointment booking system
- M-Pesa payment integration (Daraja API)
- Customer testimonials and reviews
- Contact forms
- Social media integration
- Responsive design with Tailwind CSS
- Red and black modern theme

## Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT with bcryptjs
- **Payment:** M-Pesa (Daraja API)
- **Icons:** React Icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- M-Pesa Daraja API credentials

### Installation

1. Clone the repository
```bash
git clone https://github.com/AdlByGOD/ADL.git
cd ADL
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env.local
```

Update `.env.local` with your:
- PostgreSQL connection string
- JWT secret
- Daraja API credentials

4. Setup database
```bash
npx prisma migrate dev --name init
```

5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── prisma/              # Database schema
├── src/
│   ├── app/
│   │   ├── api/        # API routes
│   │   ├── auth/       # Authentication pages
│   │   ├── booking/    # Booking system
│   │   └── page.tsx    # Homepage
│   ├── components/     # Reusable components
│   └── lib/           # Utility functions
├── .env.example       # Environment variables template
└── tailwind.config.js # Tailwind CSS config
```

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/services` - Get all services
- `POST /api/bookings` - Create booking
- `POST /api/payments/mpesa` - Initialize M-Pesa payment
- `POST /api/payments/callback` - M-Pesa callback

## Next Steps

- [ ] Implement admin dashboard
- [ ] Add email notifications
- [ ] Implement SMS notifications
- [ ] Add image upload for galleries
- [ ] Setup analytics
- [ ] Deploy to production

## License

MIT
