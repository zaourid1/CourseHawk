# CourseWise - Smart Course Selection Assistant

CourseWise is a web-based academic planning tool that helps university students plan their courses more effectively. It provides degree requirement tracking, semester planning with CRN management, prerequisite validation, course eligibility checking, and an AI-powered academic advisor chatbot.

## Features

- **Degree Progress Tracking** — View remaining requirements broken down by category (Core, Mathematics, Electives, General Education) with visual progress bars.
- **Course Catalog** — Browse 24+ courses with search and category filtering. See which courses you're eligible for and which prerequisites you're missing.
- **Semester Planner** — Create and compare multiple term plans. Add courses with CRN, professor, and schedule details. Copy CRNs for fast registration.
- **AI Academic Advisor** — Streaming chatbot powered by GPT-4o that knows your completed courses, degree requirements, and current plan. Get personalized course recommendations and generate advising requests.
- **Eligibility Report** — Visual summary of eligible vs. blocked courses, with clear prerequisite path guidance.

## Tech Stack

| Layer       | Technology                                                   |
| ----------- | ------------------------------------------------------------ |
| Frontend    | React 18, TypeScript, Tailwind CSS, shadcn/ui, Wouter        |
| Backend     | Express.js, TypeScript                                       |
| Database    | PostgreSQL, Drizzle ORM                                      |
| Auth        | Email/password with bcrypt + express-session (PostgreSQL store) |
| AI          | OpenAI API (GPT-4o) with streaming responses                 |
| Build       | Vite (client), esbuild (server)                              |

## Prerequisites

- **Node.js** 20+
- **PostgreSQL** database (local, or hosted on Supabase / Neon / Railway / etc.)
- **OpenAI API key** (for the AI advisor feature)

## Environment Variables

Create a `.env` file in the project root (see `.env.example`):

| Variable         | Required | Description                                |
| ---------------- | -------- | ------------------------------------------ |
| `DATABASE_URL`   | Yes      | PostgreSQL connection string               |
| `SESSION_SECRET`  | Yes      | Secret for signing session cookies         |
| `OPENAI_API_KEY` | Yes      | OpenAI API key for the advisor chatbot     |

## Getting Started

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd coursewise

# 2. Install dependencies
npm install

# 3. Copy environment variables and fill in your values
cp .env.example .env

# 4. Push the database schema
npm run db:push

# 5. Start the development server
npm run dev
```

The app will be available at `http://localhost:5000`.

## Scripts

| Command          | Description                                       |
| ---------------- | ------------------------------------------------- |
| `npm run dev`    | Start the development server (Express + Vite HMR) |
| `npm run build`  | Build for production (client + server)             |
| `npm run start`  | Run the production build                           |
| `npm run check`  | Run TypeScript type checking                       |
| `npm run db:push`| Push database schema changes                      |

## Production Build

```bash
npm run build
npm run start
```

This compiles the React frontend to `dist/public/` and the Express server to `dist/index.cjs`.

## Deploying to Vercel

1. Push your code to a GitHub repository.
2. Import the repository in your [Vercel dashboard](https://vercel.com/new).
3. Add environment variables (`DATABASE_URL`, `SESSION_SECRET`, `OPENAI_API_KEY`) in the Vercel project settings.
4. Vercel will auto-detect the build configuration from `vercel.json`.
5. Deploy.

> **Note:** The AI advisor uses Server-Sent Events for streaming. On Vercel's serverless platform, streaming responses have a maximum duration of 30 seconds. For long conversations, responses may be truncated. For unlimited streaming, consider deploying to a long-running server (Railway, Fly.io, a VPS, etc.).

## Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Shared UI components (shadcn/ui)
│   │   ├── hooks/        # Custom React hooks (auth, toast)
│   │   ├── lib/          # Utilities (query client, utils)
│   │   └── pages/        # Page components
│   └── index.html
├── server/               # Express backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Database operations
│   ├── db.ts             # Database connection
│   ├── static.ts         # Static file serving (production)
│   └── vite.ts           # Vite dev middleware
├── shared/               # Shared types and schemas
│   ├── schema.ts         # Drizzle ORM table definitions
│   └── models/           # Model-specific schemas
├── api/                  # Vercel serverless entry point
│   └── index.ts
├── vercel.json           # Vercel deployment config
├── drizzle.config.ts     # Drizzle Kit config
└── vite.config.ts        # Vite build config
```

## Database

The app uses PostgreSQL with Drizzle ORM. The schema includes:

- `users` / `sessions` — Authentication
- `courses` — Course catalog with prerequisites, credits, and categories
- `requirements` — Degree requirements by category
- `completed_courses` — User's completed course history
- `semester_plans` / `plan_courses` — Saved semester plans with CRN tracking
- `advisor_chats` / `advisor_messages` — AI advisor conversation history

On first launch, the app seeds 24+ courses and 4 requirement categories automatically.

## License

MIT
