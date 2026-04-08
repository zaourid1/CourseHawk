# CourseWise - Smart Course Selection Assistant

CourseWise is a full-stack web application that helps university students plan their academic journey. It combines degree requirement tracking, prerequisite-aware course browsing, semester planning with CRN management, and an AI-powered academic advisor chatbot — all in one streamlined interface.

## Features

### Degree Progress Dashboard
Track your progress toward graduation with visual breakdowns by requirement category (Core, Mathematics, Electives, General Education). At-a-glance cards show total progress, completed courses, upcoming courses, and earned credits.

### Course Catalog
Browse 24+ courses with real-time search and category filtering. Each course displays its code, name, credits, description, difficulty level, and prerequisites. Visual indicators show whether a course is completed, eligible, or locked behind unmet prerequisites.

### Semester Planner
Create and compare multiple semester plans side by side. Add courses with CRN numbers, professor names, and schedule details. View per-plan credit totals and difficulty scores. One-click CRN copying makes registration quick.

### AI Academic Advisor
Chat with a GPT-4o-powered advisor that has full context of your completed courses, remaining requirements, and current semester plan. Get personalized course recommendations, prerequisite explanations, and professionally formatted advising request documents — all with real-time streaming responses.

### Eligibility Report
See a clear visual breakdown of which courses you can take now versus which are blocked, with specific guidance on what prerequisites you still need to complete.

## Tech Stack

| Layer        | Technology                                                              |
| ------------ | ----------------------------------------------------------------------- |
| Frontend     | React 18, TypeScript, Tailwind CSS, shadcn/ui, Wouter, TanStack Query  |
| Backend      | Express.js, TypeScript, REST API                                        |
| Database     | PostgreSQL, Drizzle ORM                                                 |
| Auth         | Email/password with bcrypt, express-session (PostgreSQL session store)   |
| AI           | OpenAI API (GPT-4o) with Server-Sent Events streaming                   |
| Build        | Vite (client), esbuild (server), tsx (dev)                              |
| Deployment   | Vercel-ready with serverless entry point                                |

## Prerequisites

- **Node.js** 20+
- **PostgreSQL** database (local or hosted — Supabase, Neon, Railway, etc.)
- **OpenAI API key** (for the AI advisor feature)

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/your-username/CourseHawk.git
cd CourseHawk

# 2. Install dependencies
npm install

# 3. Set up environment variables
#    Create a .env file in the project root with:
#      DATABASE_URL=postgresql://user:password@host:5432/dbname
#      SESSION_SECRET=your-secret-key
#      OPENAI_API_KEY=sk-...

# 4. Push the database schema
npm run db:push

# 5. Start the development server
npm run dev
```

The app will be available at **http://localhost:5000**.

## Environment Variables

| Variable         | Required | Description                              |
| ---------------- | -------- | ---------------------------------------- |
| `DATABASE_URL`   | Yes      | PostgreSQL connection string             |
| `SESSION_SECRET` | Yes      | Secret for signing session cookies       |
| `OPENAI_API_KEY` | Yes      | OpenAI API key for the advisor chatbot   |

## Scripts

| Command           | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the development server (Express + Vite HMR)  |
| `npm run build`   | Build for production (client + server)              |
| `npm run start`   | Run the production build                            |
| `npm run check`   | Run TypeScript type checking                        |
| `npm run db:push` | Push database schema changes via Drizzle Kit        |

## Project Structure

```
CourseHawk/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── components/        # Shared UI components (shadcn/ui)
│   │   │   └── ui/            # 49+ reusable UI primitives
│   │   ├── hooks/             # Custom hooks (auth, toast, mobile)
│   │   ├── lib/               # Utilities (query client, helpers)
│   │   ├── pages/             # Page components
│   │   │   ├── landing.tsx    # Login / Register
│   │   │   ├── dashboard.tsx  # Degree progress overview
│   │   │   ├── courses.tsx    # Course catalog with search
│   │   │   ├── planner.tsx    # Semester plan builder
│   │   │   ├── advisor.tsx    # AI chatbot interface
│   │   │   └── eligibility.tsx# Eligibility report
│   │   ├── App.tsx            # Root component with routing
│   │   └── main.tsx           # Vite entry point
│   └── index.html
├── server/                    # Express backend
│   ├── index.ts               # Server entry point
│   ├── routes.ts              # API route handlers
│   ├── storage.ts             # Database operations (Drizzle)
│   ├── db.ts                  # Database connection
│   ├── static.ts              # Static file serving (production)
│   ├── vite.ts                # Vite dev middleware
│   └── auth/                  # Authentication module
│       ├── index.ts           # Passport + session setup
│       └── routes.ts          # Login / register / logout
├── shared/                    # Shared between client and server
│   ├── schema.ts              # Drizzle ORM table definitions
│   └── models/                # Additional model schemas
├── api/                       # Vercel serverless entry point
│   └── index.ts
├── drizzle.config.ts          # Drizzle Kit configuration
├── vite.config.ts             # Vite build configuration
├── vercel.json                # Vercel deployment settings
├── tailwind.config.ts         # Tailwind CSS theme
└── package.json
```

## Database Schema

The application uses PostgreSQL with Drizzle ORM. On first launch, the system auto-seeds 24+ courses and 4 requirement categories per user.

| Table               | Purpose                                          |
| ------------------- | ------------------------------------------------ |
| `users`             | User profiles and credentials                    |
| `sessions`          | Server-side session store                        |
| `courses`           | Course catalog (code, credits, prerequisites)    |
| `requirements`      | Degree requirements by category per user         |
| `completed_courses` | User's completed course history with grades      |
| `semester_plans`    | Named semester plans per user                    |
| `plan_courses`      | Courses within a plan (CRN, professor, schedule) |
| `advisor_chats`     | AI advisor conversation threads                  |
| `advisor_messages`  | Individual messages within conversations         |

## API Endpoints

| Method   | Endpoint                            | Description                         |
| -------- | ----------------------------------- | ----------------------------------- |
| `POST`   | `/api/login`                        | Authenticate user                   |
| `POST`   | `/api/register`                     | Create new account                  |
| `POST`   | `/api/logout`                       | End session                         |
| `GET`    | `/api/user`                         | Get current user                    |
| `GET`    | `/api/stats`                        | Dashboard statistics                |
| `GET`    | `/api/courses`                      | List all courses                    |
| `GET`    | `/api/courses/eligible`             | List eligible courses               |
| `GET`    | `/api/requirements`                 | Get degree requirements             |
| `GET`    | `/api/completed-courses`            | Get completed courses               |
| `POST`   | `/api/completed-courses`            | Mark a course as completed          |
| `DELETE` | `/api/completed-courses/:id`        | Remove a completed course           |
| `GET`    | `/api/plans`                        | List semester plans                 |
| `POST`   | `/api/plans`                        | Create a semester plan              |
| `DELETE` | `/api/plans/:id`                    | Delete a semester plan              |
| `PATCH`  | `/api/plans/:id/activate`           | Set a plan as active                |
| `POST`   | `/api/plans/:id/courses`            | Add a course to a plan              |
| `DELETE` | `/api/plans/:planId/courses/:id`    | Remove a course from a plan         |
| `GET`    | `/api/advisor/chats`                | List advisor conversations          |
| `POST`   | `/api/advisor/chats`                | Create a new conversation           |
| `DELETE` | `/api/advisor/chats/:id`            | Delete a conversation               |
| `POST`   | `/api/advisor/chats/:id/messages`   | Send message (SSE streaming reply)  |

## Deployment

### Production Build

```bash
npm run build   # Compiles React to dist/public/, Express to dist/index.cjs
npm run start   # Runs the production server
```

### Vercel

1. Push your code to GitHub.
2. Import the repository in your [Vercel dashboard](https://vercel.com/new).
3. Add environment variables (`DATABASE_URL`, `SESSION_SECRET`, `OPENAI_API_KEY`) in project settings.
4. Deploy — Vercel auto-detects the configuration from `vercel.json`.

> **Note:** The AI advisor uses Server-Sent Events for streaming. On Vercel's serverless platform, streaming responses are capped at 30 seconds. For unlimited streaming, deploy to a long-running server (Railway, Fly.io, VPS, etc.).

## License

MIT
