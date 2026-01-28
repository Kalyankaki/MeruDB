# MeruDB - The Control Plane for PostgreSQL

<p align="center">
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</p>

MeruDB is an enterprise-grade PostgreSQL management platform that combines a unified control plane, AI-powered Agentic DBAs, and a gamified learning community for PostgreSQL experts.

## Vision

MeruDB aims to be the **control plane for PostgreSQL running anywhere** - whether on-premise, in the cloud, or hybrid environments. Our platform offers:

1. **Unified Control Plane**: Manage PostgreSQL across AWS RDS, Google Cloud SQL, Azure Database, and self-hosted instances from a single dashboard.

2. **Agentic DBAs**: AI-powered database administration agents with proprietary tuning models that provide 24/7 monitoring, query optimization, and proactive recommendations.

3. **Expert Community**: A Duolingo-meets-Chess.com platform for PostgreSQL professionals to learn, compete, and contribute their expertise to improve our AI models.

## Features

### Control Plane
- Multi-cloud PostgreSQL orchestration
- Real-time monitoring and alerting
- Automated failover and recovery
- Security scanning and compliance

### Agentic DBA
- AI-powered query optimization
- Proactive performance analysis
- Index recommendations
- Security vulnerability detection
- Natural language interface

### Learning Platform
- Gamified PostgreSQL challenges
- ELO-based rating system
- Daily challenges and streaks
- Comprehensive skill paths
- Global leaderboards

### Community
- Expert knowledge sharing
- Verified expert badges
- Contribution to AI models
- Discussion forums

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js with Google OAuth
- **UI**: Tailwind CSS, Radix UI
- **Styling**: Custom design system with cyan/teal theme

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Google OAuth credentials

### Environment Setup

Create a `.env` file based on `.env.example`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/merudb"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Installation

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── community/         # Community hub
│   ├── dashboard/         # User dashboard
│   ├── dba-agent/         # AI DBA interface
│   ├── features/          # Features page
│   ├── leaderboard/       # Global rankings
│   ├── practice/          # Learning module
│   └── pricing/           # Pricing plans
├── components/            # React components
│   ├── layout/           # Layout components
│   ├── leaderboard/      # Leaderboard components
│   ├── providers/        # Context providers
│   └── ui/               # UI primitives
├── lib/                   # Utilities and configs
└── types/                 # TypeScript types
```

## Database Schema

Key models include:
- **User**: Extended with roles (LEARNER, DBA_EXPERT, CONTRIBUTOR, ENTERPRISE, ADMIN)
- **Rating**: ELO-style ratings per skill category
- **Problem**: PostgreSQL challenges with solutions
- **Submission**: User problem attempts
- **Achievement**: Gamification rewards
- **Contribution**: Expert contributions to AI models
- **AgentSession**: DBA Agent conversation logs
- **LearningPath**: Structured learning curricula

## Skill Categories

- SQL Fundamentals
- Query Optimization
- Schema Design
- Indexing Strategies
- Replication
- Backup & Recovery
- Performance Tuning
- Security
- Monitoring
- Extensions
- High Availability
- Cloud PostgreSQL
- Troubleshooting
- Migrations

## Tier System

| Tier | Rating Range |
|------|-------------|
| Grandmaster | 2800+ |
| Master | 2400-2799 |
| Diamond | 2000-2399 |
| Platinum | 1600-1999 |
| Gold | 1400-1599 |
| Silver | 1200-1399 |
| Bronze | < 1200 |

## Contributing

We welcome contributions! Please see our contributing guidelines for more information.

## License

Copyright 2026 MeruDB. All rights reserved.

---

<p align="center">
  <strong>Built with PostgreSQL, for PostgreSQL</strong>
</p>
