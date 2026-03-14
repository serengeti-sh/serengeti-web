# Serengeti Web

Frontend application for the project management platform.

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.6 | React framework (App Router) |
| React | 19.2.3 | UI library |
| TypeScript | 5.x | Type safety |
| React Query | @tanstack/react-query | Server state management |
| Zustand | Latest | Client state management |
| shadcn/ui | Base UI | UI components |
| Tailwind CSS | v4 | Styling |
| Orval | - | OpenAPI-based API code generation |
| Biome | - | Linting & formatting |

## Getting Started

### Prerequisites

- Node.js 22+
- npm 10+

### Installation

```bash
npm install
```

### Environment Variables

```bash
cp .env.example .env.local
# Edit .env.local with actual values
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### API Client Generation

```bash
# Generate once
npm run generate:api

# Watch mode for automatic regeneration
npm run generate:api:watch
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth route group
│   ├── (dashboard)/       # Dashboard route group
│   ├── api/               # API Routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── features/              # Domain-specific features
│   ├── auth/             # Authentication
│   ├── organizations/    # Organization management
│   ├── projects/         # Project management
│   └── users/            # User management
├── generated/            # Auto-generated code
│   └── api/              # Orval-generated API client
├── providers/            # React Context Providers
└── shared/               # Shared resources
    ├── components/       # Reusable components
    │   └── ui/          # shadcn/ui components
    ├── lib/             # Utility functions
    └── stores/          # Zustand stores
```

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run Biome lint check |
| `npm run lint:fix` | Fix lint issues |
| `npm run format` | Format code with Biome |
| `npm run typecheck` | Run TypeScript type check |
| `npm run generate:api` | Generate API client |

---

## Development Roadmap

### Phase 1: Foundation ✅

- [x] Project initialization (Next.js 16 + React 19)
- [x] TypeScript configuration
- [x] Tailwind CSS v4 setup
- [x] shadcn/ui setup
- [x] React Query setup
- [x] Orval API generation
- [x] Zustand state management
- [x] Husky + lint-staged
- [x] GitHub Actions CI

### Phase 2: Authentication System

- [ ] Login page
- [ ] Registration page
- [ ] Password reset
- [ ] Social login (Google, GitHub)
- [ ] Middleware route protection
- [ ] Session management

### Phase 3: Layout & Navigation

- [ ] Dashboard layout
- [ ] Sidebar navigation
- [ ] Header (user menu, notifications)
- [ ] Responsive design
- [ ] Dark mode toggle

### Phase 4: Organization Management

- [ ] Organization creation
- [ ] Organization settings
- [ ] Member invitations
- [ ] Role & permission management

### Phase 5: Project Management

- [ ] Project CRUD operations
- [ ] Project list (grid/list view)
- [ ] Project detail page
- [ ] Project settings

### Phase 6: Team Features

- [ ] Team creation
- [ ] Team member management
- [ ] Team dashboard

### Phase 7: Advanced Features

- [ ] Search functionality
- [ ] Notification system
- [ ] File upload
- [ ] Activity log
- [ ] Analytics dashboard

### Phase 8: Optimization & Deployment

- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Error tracking (Sentry)
- [ ] Monitoring setup
- [ ] CD pipeline

---

## Architecture Decisions

### State Management Strategy

- **Server State**: React Query (API data, caching)
- **Client State**: Zustand (UI state, user preferences)

### Component Design

- **Server Components**: Default choice (SEO, initial load)
- **Client Components**: Only when interactivity is required

### Styling

- Tailwind CSS v4 + CSS variables
- Consistent design system via shadcn/ui

### API Communication

- Type-safe client generated from OpenAPI spec via Orval
- Data fetching and caching via React Query

---

## Contributing

### Commit Convention

```
feat: New feature
fix: Bug fix
docs: Documentation changes
style: Formatting
refactor: Code refactoring
test: Adding tests
chore: Build/config changes
```

### Branch Strategy

- `main`: Production
- `develop`: Development
- `feature/*`: Feature development
- `fix/*`: Bug fixes

---

## License

Private Repository
