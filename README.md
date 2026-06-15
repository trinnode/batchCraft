# BatchCraft

**Batch-generate personalized flyers from a single design template and a spreadsheet.**

Upload a design once. Import your Google Forms data. Get hundreds of personalized flyers — each with the right name, photo, and details — in minutes. Built for university "Personality of the Day" posts, event flyers, and any campaign that needs batch personalization.

---

## Features

- **🎨 Design upload** — Upload a PNG/JPG template, then mark rectangular zones for each dynamic field
- **📝 Field configuration** — Configure fonts, colors, sizes, and alignment per field. Auto-sizing shrinks text to fit.
- **📊 Spreadsheet import** — Upload Excel or CSV exports from Google Forms. Drag-and-drop column mapping.
- **🖼️ Photo compositing** — Student photos from URLs are downloaded, cropped (circle or square), and placed on the flyer.
- **🏷️ Status badge** — Configurable "Personality of the Day" badge with custom font and color.
- **⚡ Batch processing** — Generate 200+ flyers in the background with real-time progress.
- **💾 Template reuse** — Save templates with all field configs. Next semester, just import new data and regenerate.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind CSS 4 |
| **Backend** | Next.js API routes, Server Components |
| **Image Engine** | Sharp + SVG overlay compositing |
| **Database** | PostgreSQL (Neon / Supabase) |
| **ORM** | Prisma 5 |
| **Auth** | NextAuth.js (Google OAuth) |
| **Storage** | Cloudflare R2 |
| **Queue** | BullMQ + Redis (Upstash) |
| **Hosting** | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 20+
- A PostgreSQL database (free: [Neon](https://neon.tech) or [Supabase](https://supabase.com))
- A Cloudflare R2 bucket ([free tier](https://dash.cloudflare.com))
- Google OAuth credentials ([console](https://console.cloud.google.com/apis/credentials))
- (Optional) A Redis instance for batch queues ([Upstash free tier](https://upstash.com))

### 1. Clone and install

```bash
git clone https://github.com/trinnode/batchCraft.git
cd batchCraft
npm install
```

### 2. Set environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | ✅ | Random string for session encryption |
| `NEXTAUTH_URL` | ✅ | Your app URL (e.g. `http://localhost:3000`) |
| `AUTH_GOOGLE_ID` | ✅ | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | ✅ | Google OAuth client secret |
| `R2_ENDPOINT` | ✅ | Cloudflare R2 S3 endpoint |
| `R2_ACCESS_KEY_ID` | ✅ | R2 API access key |
| `R2_SECRET_ACCESS_KEY` | ✅ | R2 API secret key |
| `R2_BUCKET_NAME` | ✅ | R2 bucket name |
| `R2_PUBLIC_URL` | ✅ | R2 public URL for serving images |
| `REDIS_URL` | ❌ | Redis URL (skip for single-user use) |

### 3. Initialize the database

```bash
npx prisma migrate dev --name init
```

### 4. Run the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

---

## Deployment (Vercel)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/trinnode/batchCraft)

### Manual deployment

1. Push the repo to GitHub
2. Import the repository in [Vercel](https://vercel.com/new)
3. Add all environment variables from `.env.example` in the Vercel project settings
4. Set the build command: `npm run build`
5. Deploy

### Post-deployment

```bash
# Run database migrations on your production database
npx prisma migrate deploy
```

---

## How It Works

```
Upload Design → Configure Fields → Import Spreadsheet → Preview → Generate All → Download ZIP
```

1. **Upload a design** — Your PNG/JPG flyer template with blank spaces for dynamic content
2. **Configure fields** — Draw rectangles on the design for each dynamic element (name, photo, email, etc.). Pick fonts, colors, sizes.
3. **Import data** — Upload your Google Forms export (Excel or CSV). Map spreadsheet columns to your configured fields via drag-and-drop.
4. **Preview** — Generate a sample flyer to verify everything looks right
5. **Generate all** — Queue the full batch. Watch real-time progress as each flyer is generated.
6. **Download** — Download individual flyers or everything as a ZIP.

---

## Project Structure

```
src/
├── app/                  # Next.js App Router pages & API routes
│   ├── api/             # REST API endpoints (templates, fields, generate, upload, batches)
│   ├── dashboard/       # Dashboard with template list
│   ├── templates/       # Create, edit, and generate pages
│   │   ├── new/         # Design editor with interactive canvas
│   │   └── [id]/
│   │       ├── edit/    # View/configure template
│   │       └── generate/# Data import, column mapping, batch generation
│   └── batches/         # Batch progress and results
├── components/
│   ├── layout/          # Navbar, Logo, Providers
│   ├── design-editor/   # Canvas, field overlays, toolbars
│   ├── field-config/    # Font selector, color picker, alignment
│   ├── data-import/     # File upload, preview, column mapper
│   └── generate/        # Sample preview, progress tracker, ZIP download
├── lib/
│   ├── image-engine.ts  # Sharp + SVG compositing, auto font-sizing
│   ├── data-parser.ts   # Excel/CSV parsing
│   ├── queue.ts         # BullMQ batch job queue
│   ├── r2.ts            # Cloudflare R2 storage client
│   └── auth.ts          # NextAuth configuration
├── db/
│   └── client.ts        # Prisma client singleton
└── types/
    └── index.ts         # TypeScript interfaces
```

---

## API Overview

| Method | Route | Purpose |
|--------|-------|---------|
| `GET/POST` | `/api/templates` | List / create templates |
| `GET/PUT/DELETE` | `/api/templates/[id]` | Read / update / delete template |
| `GET/POST` | `/api/templates/[id]/fields` | List / add fields |
| `PUT/DELETE` | `/api/templates/[id]/fields/[fid]` | Update / delete field |
| `POST` | `/api/upload` | Upload design image |
| `POST` | `/api/upload/data` | Upload spreadsheet |
| `POST` | `/api/generate/preview` | Generate a single preview flyer |
| `POST` | `/api/generate/batch` | Start batch generation |
| `GET` | `/api/batches/[id]` | Get batch status and results |

---

## Running Tests

```bash
# Test the image generation engine (auto font-sizing + SVG compositing)
npx tsx src/lib/__tests__/image-engine.test.ts
```

---

## License

MIT
