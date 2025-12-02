# HustleHub - Campus Freelance Marketplace

## Overview
HustleHub is a campus-focused freelance and gig marketplace for University of Lagos (UNILAG) students. Students can sign up, log in, post gigs, apply for gigs, and manage their profile. The platform also supports verified lecturers, alumni, and business owners as "external clients."

## Current State
- **Authentication**: Fully functional session-based auth with password hashing
- **User Roles**: Students (purple badge) and External Clients (yellow badge)
- **Gig System**: Complete CRUD for gigs with skill matching
- **Application System**: Students can apply to gigs, clients can accept/reject
- **Wallet System**: Escrow, earnings tracking, 10% platform fee

## Project Architecture

### Frontend (React + Vite)
```
client/src/
├── components/        # Reusable UI components
│   ├── Dashboard.tsx  # Main dashboard with tabs
│   ├── GigCard.tsx    # Gig display card
│   ├── GigGrid.tsx    # Grid layout for gigs
│   ├── AuthForms.tsx  # Login/Register forms
│   ├── Wallet.tsx     # Wallet display with transactions
│   ├── PaymentModal.tsx  # Payment UI (mock)
│   └── ...
├── hooks/             # Custom React hooks
│   ├── useAuth.ts     # Authentication state
│   ├── useGigs.ts     # Gig CRUD operations
│   ├── useApplications.ts  # Application management
│   ├── useWallet.ts   # Wallet operations
│   └── useStats.ts    # Platform statistics
├── pages/             # Route components
│   ├── Home.tsx       # Landing page
│   ├── Login.tsx      # Login page
│   ├── Register.tsx   # Registration page
│   ├── DashboardPage.tsx  # User dashboard
│   ├── GigsPage.tsx   # Browse gigs
│   └── PostGigPage.tsx  # Create new gig
└── lib/
    └── queryClient.ts  # React Query setup
```

### Backend (Express + PostgreSQL)
```
server/
├── routes.ts          # All API endpoints
├── storage.ts         # Database operations via Drizzle ORM
├── db.ts              # Database connection (Neon)
└── index.ts           # Server entry point

shared/
└── schema.ts          # Database schema + Zod validation
```

## Database Schema

### Users
- `id`: UUID primary key
- `email`: Unique email (UNILAG validation for students)
- `password`: Hashed with scrypt
- `name`: Full name
- `role`: "student" | "external_client"
- `isVerified`: Auto-verified for UNILAG emails
- `skills`: Text array
- `bio`: Optional

### Gigs
- `id`: UUID primary key
- `title`, `description`, `price`, `category`
- `skills`: Text array for matching
- `status`: "open" | "in_progress" | "completed" | "cancelled"
- `authorId`: FK to users
- `assignedTo`: FK to users (when hired)

### Applications
- `id`: UUID primary key
- `gigId`: FK to gigs
- `applicantId`: FK to users
- `coverLetter`: Optional
- `status`: "pending" | "accepted" | "rejected"

### Wallet Transactions
- `id`: UUID primary key
- `userId`: FK to users
- `gigId`: Optional FK to gigs
- `amount`: Integer (in Naira)
- `type`: "earning" | "withdrawal" | "escrow" | "platform_fee"
- `status`: "pending" | "completed" | "processing" | "failed"

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user
- `PATCH /api/auth/me` - Update profile

### Gigs
- `GET /api/gigs` - List all gigs (with filters)
- `GET /api/gigs/matching` - Get skill-matched gigs
- `GET /api/gigs/:id` - Get single gig
- `POST /api/gigs` - Create gig
- `PATCH /api/gigs/:id` - Update gig

### Applications
- `GET /api/applications` - My applications
- `POST /api/gigs/:id/apply` - Apply to gig
- `GET /api/gigs/:id/applications` - Get gig applicants (owner only)
- `PATCH /api/applications/:id/status` - Accept/reject

### Wallet
- `GET /api/wallet` - Get balance
- `GET /api/wallet/transactions` - Get transactions
- `POST /api/wallet/withdraw` - Request withdrawal
- `POST /api/gigs/:id/pay` - Pay for gig (escrow)
- `POST /api/gigs/:id/complete` - Release escrow

### Stats
- `GET /api/stats` - Platform statistics

## User Preferences
- Purple theme (#6A0DAD) for branding
- Student badge: Purple
- External client badge: Yellow
- 10% platform fee on all transactions

## Key Features
1. **Role-based Access**: Students can work and post; external clients can only post
2. **UNILAG Email Validation**: Students must use @unilag.edu.ng or @live.unilag.edu.ng
3. **Skill Matching**: Gigs are sorted by skill relevance to the user
4. **Escrow System**: Money held until job completion
5. **Verification Badges**: Visual trust indicators

## Development Commands
```bash
npm run dev          # Start dev server
npm run db:push      # Push schema changes
npm run db:studio    # Open Drizzle Studio
```

## Recent Changes
- Connected frontend to real backend APIs
- Implemented session-based authentication
- Added wallet transactions tracking
- Created skill matching algorithm
- Built applicant management system
