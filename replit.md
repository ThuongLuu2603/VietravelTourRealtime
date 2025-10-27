# Vietravel Dashboard

## Overview

A comprehensive dashboard application for Vietravel's business operations management, designed for CEO and Board of Directors reporting. The system provides real-time insights into revenue, tour operations, service inventory, contract management, planning, customer metrics, financial performance, risk indicators, and marketing campaigns.

**Tech Stack:**
- **Frontend:** React with TypeScript, Vite build system
- **UI Framework:** shadcn/ui components (Radix UI primitives) with Tailwind CSS
- **Backend:** Express.js with TypeScript
- **Database:** PostgreSQL via Drizzle ORM (using @neondatabase/serverless driver)
- **State Management:** TanStack Query (React Query) for server state
- **Routing:** Wouter (lightweight client-side routing)
- **Charts:** Recharts for data visualization

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Component-Based React Application:**
- Single-page application (SPA) with client-side routing
- Role-based access control via RoleContext (9 roles: SP1, SP2, SP3, PTKD, TCKT, CSKH, ĐHKD, ĐVKD, R&D, Admin)
- Page-based routing structure with 11 main views (BusinessHealth, ServiceRepository, Contracts, Planning, Products, Customers, Branches, Financial, Risk, Campaigns, Admin)

**Design System:**
- Material Design principles with Ant Design Pro dashboard patterns
- Custom Tailwind configuration with Vietravel brand colors (Gold #FCCC0C, Navy Blue #1E3A8A)
- shadcn/ui "new-york" style variant for consistent component theming
- Dark mode support with theme toggle

**State Management Pattern:**
- Server state: TanStack Query for API data fetching, caching, and synchronization
- Client state: React Context for role selection and theme
- No global state library - leverages React Query's built-in cache management

**Data Visualization:**
- Custom chart components wrapping Recharts (LineChart, BarChart, PieChart, DonutChart, GaugeChart, StackedBarChart, MapChart)
- Consistent data formatting for Vietnamese locale and currency

### Backend Architecture

**Express.js API Server:**
- RESTful API design with resource-based endpoints
- Middleware stack: JSON body parsing, request logging, error handling
- Development mode: Vite middleware integration for HMR
- Production mode: Serves static built assets

**Storage Layer Abstraction:**
- IStorage interface defines data access contract
- Currently in-memory storage implementation (server/storage.ts)
- Designed for easy migration to Drizzle ORM PostgreSQL implementation
- Resource entities: Services, Contracts, Plans, NPS Data, Complaints, Forecasts, Financial Metrics, Risk Indicators, Campaigns

**API Endpoint Structure:**
- `/api/services` - Service repository CRUD operations
- `/api/contracts` - Contract management
- `/api/plans` - Planning and targets
- `/api/nps/*` - Customer satisfaction data
- `/api/complaints/*` - Customer complaints
- `/api/financial-metrics` - Financial KPIs
- `/api/risk-indicators` - Risk assessment data
- `/api/campaigns` - Marketing campaign tracking
- `/api/datanet/*` - Revenue, tours, branches data
- `/api/etour/customers` - Customer metrics
- `/api/ppm/partners` - Partner data

### Database Schema Design

**Drizzle ORM with PostgreSQL:**
- Schema definition in shared/schema.ts using drizzle-zod for validation
- UUID primary keys with PostgreSQL gen_random_uuid()
- Core tables:
  - `services` - Service inventory (hotels, flights, transport, tours) with partner relationships
  - `contracts` - HDNT and Group contracts with payment terms
  - `plans` - Yearly/quarterly/monthly revenue and profit targets
  - Additional tables for NPS, complaints, forecasts, financial metrics, risk indicators, campaigns

**Type Safety:**
- Zod schemas for runtime validation
- TypeScript types generated from Drizzle schema
- Shared types between frontend and backend via barrel exports

### Authentication & Authorization

**Role-Based Access Control (RBAC):**
- Nine role types defined in shared schema
- Frontend role context determines UI visibility and edit permissions
- Role-specific feature access (e.g., SP roles can edit services/contracts, ĐHKD can edit plans)
- No authentication layer implemented yet - role selection via UI dropdown

### Development Workflow

**Module Resolution:**
- Path aliases configured in tsconfig.json and vite.config.ts
  - `@/*` → client/src/*
  - `@shared/*` → shared/*
  - `@assets/*` → attached_assets/*

**Development Server:**
- Vite dev server with HMR for frontend
- Express server proxies API requests
- Concurrent development setup via single server process

**Build Process:**
- Client build: Vite bundles React app to dist/public
- Server build: esbuild bundles Express server to dist/index.js
- ESM module format throughout (package.json type: "module")

## External Dependencies

### Database
- **NeonDB Serverless PostgreSQL** - Serverless Postgres provider via @neondatabase/serverless
- **Drizzle ORM** - TypeScript ORM for type-safe database queries
- **drizzle-kit** - Database migrations and schema management

### UI Component Libraries
- **Radix UI** - Headless component primitives (20+ component packages)
- **shadcn/ui** - Pre-styled component collection built on Radix
- **Recharts** - Chart library for data visualizations
- **Lucide React** - Icon library
- **embla-carousel-react** - Carousel component

### Utilities & Validation
- **Zod** - Runtime type validation and schema definition
- **date-fns** - Date manipulation with Vietnamese locale support
- **React Hook Form** - Form state management
- **class-variance-authority** - Component variant styling
- **tailwind-merge + clsx** - Utility class merging

### Development Tools
- **Replit Plugins** - Development banner, runtime error modal, cartographer for Replit environment
- **Vite** - Build tool and dev server
- **esbuild** - Server-side bundler
- **tsx** - TypeScript execution for development

### Session Management
- **connect-pg-simple** - PostgreSQL session store for Express sessions (included but not yet configured)

### Future Integration Points
- Session-based authentication (connect-pg-simple ready)
- PostgreSQL database connection (Drizzle schema and migrations ready)
- API integrations for external tour/booking systems referenced in design docs