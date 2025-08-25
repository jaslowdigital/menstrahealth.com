# Overview

Mensta Health is a React-based web application focused on menstrual health education and awareness. The application provides comprehensive information about menstrual hygiene practices, addresses common barriers to menstrual health, and promotes community education to break stigmas around menstruation. Built as a single-page application with multiple sections covering key practices, health implications, and resources for menstrual wellness.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom color variables for consistent theming (primary pink and accent green color scheme)
- **UI Components**: Radix UI primitives with shadcn/ui component system for accessible, customizable interface elements
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Structure**: RESTful API with `/api` prefix routing (currently minimal implementation)
- **Storage Interface**: Abstract storage layer with in-memory implementation for user management
- **Development**: Hot module replacement and development server integration through Vite

## Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle with Neon Database serverless connector
- **Schema**: User management with username/password authentication structure
- **Migrations**: Database migrations managed through Drizzle Kit
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple

## Authentication & Authorization
- **Strategy**: Traditional session-based authentication (infrastructure prepared but not fully implemented)
- **User Model**: Simple username/password system with UUID primary keys
- **Session Storage**: PostgreSQL-backed sessions for scalability
- **Security**: Basic credential handling with password storage (implementation incomplete)

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Image Assets**: Unsplash for stock photography (healthcare and wellness imagery)
- **Font Service**: Google Fonts (Inter font family)
- **Development Tools**: Replit integration for cloud development environment
- **UI Framework**: Radix UI for accessible component primitives
- **Styling**: Tailwind CSS for utility-first styling approach
- **Form Handling**: React Hook Form with Zod validation schemas
- **Date Utilities**: date-fns for date manipulation
- **Icons**: Lucide React for consistent icon system