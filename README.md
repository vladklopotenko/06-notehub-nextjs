# 06-notehub-nextjs

NoteHub · Next.js App Router, TypeScript, Axios, TanStack Query with SSR hydration, Formik and Yup.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Before running with the real API, obtain your own NoteHub token using [the API documentation](https://notehub-public.goit.study/api/docs) and set it in `.env.local`. Keep it out of Git and configure it in Vercel for a real deployment. The LMS-specified `NEXT_PUBLIC_` variable is included in browser JavaScript; use an isolated coursework token, not a personal production credential. `NEXT_PUBLIC_NOTEHUB_API_URL` may be pointed at a local mock for development.

Routes: `/`, `/notes`, and `/notes/[id]`. Run `npm run typecheck` and `npm run build` to verify the project.

Styles: GoIT `react-notehub-styles`, branch `hw-06`; its license is included.
