# WeboX - Payment Gateway Platform

A modern payment gateway platform built with Next.js 14, featuring secure transactions, admin dashboard, and comprehensive analytics.

## Features

- 🔐 Secure user authentication with NextAuth.js
- 💳 Multiple payment method support
- 📊 Real-time analytics dashboard
- 🛡️ RBI compliance monitoring
- 👨‍💼 Admin panel for transaction management
- 📱 Responsive design
- 🗄️ SQLite database with Prisma ORM

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd WeboX
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your `.env` file with:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
JWT_SECRET="your-jwt-secret"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your-admin-password"
OWNER_ACCESS_KEY="your-access-key"
```

5. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/                    # Next.js 14 app directory
│   ├── admin/             # Admin dashboard pages
│   ├── api/               # API routes
│   └── (auth)/            # Authentication pages
├── components/            # Reusable components
├── lib/                   # Utility functions and configurations
└── types/                 # TypeScript type definitions
```

## API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/admin/auth` - Admin authentication

### Analytics
- `GET /api/admin/analytics` - Get transaction analytics

### User Management
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create new user

## Admin Dashboard

Access the admin dashboard at `/admin/login` with your configured admin credentials.

Features:
- User management
- Transaction monitoring
- Analytics and reporting
- System health monitoring

## Development

### Database Schema

The application uses Prisma with SQLite. Key models include:
- User
- Transaction
- Session

### Adding New Features

1. Create API routes in `src/app/api/`
2. Add components in `src/components/`
3. Update database schema in `prisma/schema.prisma`
4. Run `npx prisma db push` to apply changes

## Deployment

The application is ready for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.