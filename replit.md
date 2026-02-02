# CourseWise - Smart Course Selection Assistant

## Overview

CourseWise is a web-based academic planning tool designed to help university students plan their courses more effectively. The system provides degree requirement tracking, semester planning, prerequisite validation, course eligibility checking, and an AI-powered advisor chatbot. Students can view remaining requirements, build future semester plans, receive course recommendations, and generate advising requests.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React context for UI state (theme, auth)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme configuration supporting light/dark modes
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a page-based structure with shared components. Main pages include Dashboard, Courses, Planner, Advisor, and Eligibility Report. Authentication state is managed through a custom `useAuth` hook that communicates with the backend session.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful JSON APIs with `/api` prefix
- **Authentication**: Replit Auth integration using OpenID Connect with Passport.js
- **Session Management**: PostgreSQL-backed sessions via connect-pg-simple
- **AI Integration**: OpenAI API accessed through Replit AI Integrations for the advisor chatbot

The server uses a modular structure with separate files for routes, storage operations, and integrations. The storage layer (`storage.ts`) provides an abstraction over database operations for courses, requirements, completed courses, semester plans, and advisor chats.

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` with model-specific files in `shared/models/`
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization

Key database tables:
- `users` and `sessions` - Authentication (mandatory for Replit Auth)
- `courses` - Course catalog with prerequisites, credits, and categories
- `requirements` - Degree requirements by category with credit tracking
- `completed_courses` - User's completed course history
- `semester_plans` and `plan_courses` - Saved semester plans
- `advisor_chats` and `advisor_messages` - AI advisor conversation history
- `conversations` and `messages` - General chat storage

### Build and Deployment
- **Development**: `tsx` for TypeScript execution with Vite dev server
- **Production Build**: Custom build script using esbuild for server bundling and Vite for client
- **Output**: Server compiled to `dist/index.cjs`, client to `dist/public/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- Uses `pg` driver with Drizzle ORM

### Authentication
- **Replit Auth**: OpenID Connect authentication with automatic user provisioning
- Requires `ISSUER_URL`, `REPL_ID`, and `SESSION_SECRET` environment variables

### AI Services
- **OpenAI API**: Accessed through Replit AI Integrations
- Requires `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL`
- Used for advisor chatbot responses and potential voice features

### UI Dependencies
- Full shadcn/ui component suite (Radix UI primitives)
- Tailwind CSS for styling
- Lucide React for icons
- Embla Carousel, React Day Picker, Recharts for specialized components