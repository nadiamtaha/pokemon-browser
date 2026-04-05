# Pokédex — Frontend Assessment Solution

A production-minded solution for the **React Engineer** assessment, implemented with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **React Query**, **Suspense**, **Error Boundaries**, and **React Server Components**.

This project follows the exact functional requirements from the task file and adds extra value with scalable architecture, accessibility, SEO metadata, resilient UX states, prefetching, testing-ready structure, and a polished README.

## Live requirements covered

- Two Pokémon list variations
  - **Pagination controls**
  - **Load More button**
- Dedicated detail page for each Pokémon
- Loading states
- Error states with retry
- Fully responsive layout
- Clean separation of concerns
- TypeScript
- Tailwind CSS
- Ready for deployment on **Vercel**
- Public Git workflow ready

## Bonus features included

- **React Query** for fetching and caching
- **React Suspense** for loading boundaries
- **Error Boundaries**
- **React Server Components** via Next.js App Router
- **Server-side prefetching + hydration**
- **Optimized metadata and route structure**
- **Accessible interactions**
- **Reusable UI primitives**
- **Testing-ready utility structure**

---

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- TanStack React Query
- react-error-boundary
- Vitest (structure ready)

---

## Project structure

```bash
app/
  layout.tsx
  page.tsx
  loading.tsx
  error.tsx
  pokemon/[name]/page.tsx
  pokemon/[name]/loading.tsx
  pokemon/[name]/error.tsx

components/
  providers/
  pokedex/
  ui/

lib/
  api/
  constants/
  queries/
  types/
  utils/

tests/
```

---

## Architecture decisions

### 1) Next.js App Router
Used to include **React Server Components** naturally and keep route-based loading/error boundaries first-class.

### 2) React Query
Used for:
- caching
- request deduplication
- retry policies
- pagination queries
- infinite queries for load more

### 3) Suspense
Both list modes and details page are wrapped in Suspense boundaries for clean asynchronous UX.

### 4) Error Boundaries
Route-level and component-level recovery flows are included so failed requests can be retried without a full refresh.

### 5) Clean separation of concerns
- `lib/api` handles network calls and shaping
- `lib/queries` centralizes query config
- `components/pokedex` renders views
- routes only compose pages

---

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

---

## Build

```bash
npm run build
npm run start
```

---

## Deployment

### Vercel
1. Push repo to GitHub
2. Import project in Vercel
3. Deploy

No special environment variables are required.

---

## Routes

- `/` → main Pokédex page with both list modes
- `/pokemon/[name]` → dedicated Pokémon details page

---

## UX extras added

- Search-engine-friendly metadata
- Keyboard-focus states
- Reusable skeleton loaders
- Empty-safe badge rendering
- Capitalized labels
- Graceful image fallbacks
- Query prefetching on server and hover
- Sticky section header on detail page
- Lightweight testing setup placeholder

---

## Submission checklist mapping

### Task file compliance
- Pixel-minded, polished layout
- Fully responsive
- Pagination implemented
- Load more implemented
- Dedicated detail route implemented
- Loading and error states implemented
- Modular code structure
- Deployable
- Clean repository structure
- README included

