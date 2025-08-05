# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Icebreaker Bingo is a summer-themed PWA built for a 120-person company social event. Players receive randomized 5x5 bingo cards with prompts in three categories (personal, random, company) and fill them by interacting with colleagues.

## Core Architecture

**Data Flow**: Admin uploads prompts → Game sessions created → Players get unique cards → Offline-first tile completion → Background sync

**Key Models**:
- `Player`: Email-based sessions with JSON card layouts
- `Completion`: Tile answers linked to players and positions
- `GameSession`: Active prompt sets for card generation

**PWA Strategy**: Service worker caches assets and queues API calls during offline periods, syncing via IndexedDB when connectivity returns.

## Development Commands

```bash
# Development
npm run dev          # Start with Turbopack (http://localhost:3000)

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # ESLint checks

# Database
npx prisma migrate dev --name <migration_name>  # Create and apply migration
npx prisma studio    # Database GUI
npx prisma generate  # Regenerate client after schema changes
```

## Critical Implementation Details

**Database**: SQLite with Prisma ORM. Card layouts stored as JSON in `Player.cardLayout` field.

**Offline Functionality**: 
- Service worker (`/public/sw.js`) handles caching and background sync
- Completion submissions queued in IndexedDB when offline
- Automatic sync when connection restored

**Card Generation Logic**: Must ensure category distribution across 25 tiles, avoid duplicates, and support 120+ unique cards from prompt pool.

**Summer Theme Colors**:
- Coral: `#FF7F7F` (primary actions)
- Mint: `#98FB98` (secondary elements) 
- Sky Blue: `#87CEEB` (backgrounds)
- Sunny Yellow: `#FFD700` (accents)

## Route Structure

- `/` - Landing page with admin/player navigation
- `/admin` - Prompt upload and game management
- `/play` - Player login and bingo card interface
- `/api/prompts` - Prompt management endpoints
- `/api/players` - Player session management
- `/api/completions` - Tile completion handling

## Sample Prompts Format

Expected JSON structure for admin uploads:
```json
{
  "personal": ["Has traveled to more than 3 countries", ...],
  "random": ["Can solve a Rubik's cube", ...], 
  "company": ["Has worked at the company for more than 2 years", ...]
}
```

## Performance Requirements

- Support 120 concurrent users
- <200ms tile interaction response time
- 5+ minutes offline functionality
- Zero data loss during network interruptions

## Key Files

- `src/lib/db.ts` - Prisma client configuration
- `src/types/index.ts` - TypeScript interfaces for all data models
- `public/prompts-sample.json` - Reference prompt structure
- `public/sw.js` - Service worker for offline functionality
- `prisma/schema.prisma` - Database schema definition