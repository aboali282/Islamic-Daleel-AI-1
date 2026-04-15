# Daleel - Islamic AI Chatbot

## Overview

Daleel (دليل) is an Islamic educational AI assistant that answers questions using the Qur'an and authentic Hadith (Sahih collections only). The application features a chat interface for Islamic Q&A and a Qur'an reader with Uthmani Arabic script. The AI explicitly does not issue fatwas (religious rulings) but provides educational context and source citations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Build Tool**: Vite with hot module replacement
- **Bilingual Support**: Custom language context for Arabic/English with RTL support

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints with Server-Sent Events (SSE) for streaming chat responses
- **AI Integration**: OpenAI SDK connected via Replit AI Integrations (environment variables `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL`)

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **Tables**: users, conversations, messages
- **Migrations**: Managed via `drizzle-kit push`

### Key Design Decisions

1. **Streaming Chat Responses**: Uses SSE for real-time AI response streaming to improve perceived latency
2. **Shared Schema**: Database schema defined in `shared/` directory for type safety across client and server
3. **Islamic System Prompt**: Carefully crafted AI prompt ensures responses cite Qur'an verses and authentic Hadith while avoiding religious rulings
4. **Typography System**: Specialized Arabic font support (Scheherazade New, Amiri) for proper Uthmani script rendering
5. **Theme System**: Light/dark mode with Islamic green color palette + 6 animated background themes for dark mode
6. **Background Theme System**: 6 animated Islamic backgrounds selectable from Settings — each self-contained component with 60fps CSS animations. Themes: Arabesque Gold, Night Sky & Mosque, Aurora Haram, Desert Dusk, Kaaba Minimal, Green Dome. Persisted to localStorage. Smooth crossfade transitions between themes.

### Background Theme Architecture
- `client/src/components/background-theme-context.tsx` — global context + BgThemeId type + BG_THEMES metadata
- `client/src/components/backgrounds/` — one file per theme + `background-switcher.tsx` (crossfade logic) + `theme-picker.tsx` (Settings UI)
- Themes render at `position: fixed, z-index: -1` (dark mode only)
- Main app container becomes transparent when a theme is active, letting the background show through
- All animations: CSS keyframes using transform/opacity only for GPU-accelerated 60fps

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components including shadcn/ui
    pages/        # Route pages (chat, quran)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  routes.ts       # API route definitions
  storage.ts      # Database access layer
  db.ts           # Database connection
  replit_integrations/  # AI and utility modules
shared/           # Shared types and schema
  schema.ts       # Drizzle database schema
```

## External Dependencies

### AI Services
- **OpenAI API**: Accessed through Replit AI Integrations for chat completions and image generation
- **Environment Variables Required**:
  - `AI_INTEGRATIONS_OPENAI_API_KEY`
  - `AI_INTEGRATIONS_OPENAI_BASE_URL`

### Database
- **PostgreSQL**: Required for data persistence
- **Environment Variables Required**:
  - `DATABASE_URL`

### External APIs
- **Google Fonts**: Arabic typography (Scheherazade New, Amiri, Inter)

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `openai`: AI API client
- `@tanstack/react-query`: Server state management
- `@radix-ui/*`: Accessible UI primitives
- `tailwindcss`: Utility-first CSS