# AGENTS.md — Project Context for AI Tools

> **Auto-generated** by `scripts/sync-context.js` — do not edit manually.
> Last synced: 2026-07-09

> AI tools (opencode, Cursor, Copilot, Windsurf, Aider, etc.) read this file
> to understand the project before making changes.

---

## 1. Project Identity

| Field | Value |
|-------|-------|
| **Name** | Abasin Travels |
| **Description** | Full-stack travel & tourism web application |
| **Live URL** | https://abasintravels.com |
| **Repository** | https://github.com/AlHamidMehmood/abasintravels |
| **Contact** | Irfan Ahmad Jaleel — seeyou@abasintravels.com — +92 333 9105205 |
| **WhatsApp** | https://wa.me/923339105205 |

## 2. Architecture

- **Pattern:** Decoupled MVC — frontend and backend are separate codebases
- **Deployment:** Combined into single Express app — frontend statically exported to `backend/public/`
- **Single process:** Express handles API routes (`/api/*`) and static files (`/*`) on one port
- **Database:** MongoDB Atlas with Mongoose ODM
- **Image hosting:** Cloudinary (prepared for future upload features)

## 3. Tech Stack

### Backend

| Package | Version | Purpose |
|---------|---------|----------|
| express | ^4.21.2 | HTTP server |
| mongoose | ^9.7.0 | MongoDB ODM |
| cors | ^2.8.5 | CORS |
| dotenv | ^16.4.7 | Env vars |
| cloudinary | ^2.5.1 | Image hosting |
| multer | ^1.4.5-lts.1 | File upload |
| multer-storage-cloudinary | ^4.0.0 | Multer→Cloudinary |
| nodemon | ^3.1.9 | Dev auto-restart |
| **Module system** | module | ES Modules |

### Frontend

| Package | Version | Purpose |
|---------|---------|----------|
| next | 16.2.10 | React framework (static export) |
| react | 19.2.4 | UI library |
| react-dom | 19.2.4 | React DOM |
| next-themes | ^0.4.6 | Dark/light mode |
| lucide-react | ^1.23.0 | Icons |
| tailwindcss | ^4 | Utility CSS |
| typescript | ^5 | Type system |

### Infrastructure

| Service | Purpose |
|---------|----------|
| MongoDB Atlas | Cloud database (free M0 tier) |
| Cloudinary | Image hosting |
| GitHub | Source control + auto-deploy |
| Hostinger | Production hosting (Node.js 20.x) |

## 4. API Reference

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| MOUNT | `/api/inquiries` | Router mount → inquiryRoutes |

**POST /api/inquiries** — `{ fullName, email, phone, service, customService? }` → 201
**GET /api/inquiries** — Returns `{ success, count, data: [...] }`

**Service enum:** airline-tickets | star-umrah | umrah-visa | holy-city-transport | hotel-reservations | travel-insurance | other

## 5. Database Schema

### Inquiry Model

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| fullName | String | Yes | — |
| email | String | Yes | — |
| phone | String | Yes | — |
| service | String | Yes | Enum: airline-tickets, star-umrah, umrah-visa, holy-city-transport, hotel-reservations, travel-insurance, other,  |
| customService | String | No | Default: null |
| createdAt/updatedAt | Date | Auto | Timestamps enabled |

## 6. Frontend Routes

| Route | File | Metadata |
|-------|------|----------|
| `/contact` | frontend/app/contact/page.tsx | Custom |
| `/` | frontend/app/page.tsx | Default |

> ⚠️ `/services` is linked in Navbar/Footer but has no page — results in 404.

## 7. Components

| Component | Type | Description |
|-----------|------|-------------|
| ContactForm | Client | Inquiry form with validation |
| Footer | Server | Site footer |
| Navbar | Client | Sticky glassmorphism nav |
| ServiceCard | Server | Service display card |
| ThemeProvider | Client | next-themes wrapper |

## 8. Build Pipeline

```bash
# Development
cd backend && npm run dev       # Backend (port 5000)
cd frontend && npm run dev       # Frontend (port 3000)

# Production build (Hostinger auto-runs)
cd backend && npm run build      # Builds frontend → copies to public/
# Steps: npm install → next build → cp out/ public/ → cleanup
```

## 9. Environment Variables

> ⚠️ Only NAMES listed — never commit actual values.

| Variable | Purpose |
|----------|----------|
| `PORT` | Server port |
| `NODE_ENV` | Environment mode |
| `MONGO_URI` | MongoDB connection string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account |
| `CLOUDINARY_API_KEY` | Cloudinary key |
| `CLOUDINARY_API_SECRET` | Cloudinary secret |

All in `backend/.env` (gitignored). Production: Hostinger env panel.

## 10. Coding Conventions

- **Modules:** ES Modules (`import`/`export`) everywhere
- **Backend:** Express + Mongoose, plain JavaScript
- **Frontend:** TypeScript, App Router, React 19
- **Styling:** Tailwind CSS v4, glassmorphism utilities, dark mode via next-themes
- **Components:** Client (`"use client"`) for interactive, Server (default) for static
- **Errors:** Express error middleware, async controllers with `try/catch`
- **DB:** Graceful degradation — server starts without MongoDB

## 11. Known Issues

| Issue | Severity |
|-------|----------|
| Missing /services page | Medium |
| Test script uses `name` instead of `fullName` | Low |
| Upload middleware unused | Low |

## 12. Development Commands

```bash
npm run sync                     # Regenerate AGENTS.md
cd backend && npm run dev        # Start backend
cd frontend && npm run dev       # Start frontend
cd backend && npm run build      # Full production build
cd backend && node scripts/test-inquiry.js  # Test API
git add . && git commit -m "msg" # Pre-commit hook syncs AGENTS.md
git push origin main             # Triggers Hostinger deploy
```

---
*Auto-generated by `scripts/sync-context.js` — run `npm run sync` to update.*
