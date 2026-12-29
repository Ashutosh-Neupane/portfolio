# Portfolio

Personal site of Ashutosh Neupane, software developer in Kathmandu. Live at
[portfolio-ashutosh-neupane.vercel.app](https://portfolio-ashutosh-neupane.vercel.app).

The page opens with a small working demo: a burst water pipe is reported to a ward office, and each missed deadline moves
it up to the Palika, the District and the Province. It follows the high-priority rules in
[nepal-civic](https://github.com/Ashutosh-Neupane/nepal-civic) (48 hours per office).

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Nodemailer, Vercel Analytics. The typeface is Anek
Devanagari, which covers both English and Nepali.

## Run it locally

Needs Node.js 24 (see `.nvmrc`).

```bash
npm ci
cp .env.example .env.local   # only needed for the contact form
npm run dev
```

Open http://localhost:3000.

| Variable | Purpose |
|---|---|
| `EMAIL_USER` | Gmail address that sends and receives contact messages |
| `EMAIL_PASS` | Gmail [app password](https://support.google.com/accounts/answer/185833) for that address |

Without them the site still runs, and the form tells visitors to use email instead.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build, including type checking |
| `npm start` | Serve the production build |
| `npm run typecheck` | Type check only |

## Where things are

```
app/page.tsx                 The page
app/api/contact/route.ts     Contact form endpoint: validation, honeypot, email
components/escalation.tsx    The deadline demo
components/contact-form.tsx  Contact form
lib/content.ts               Projects, client work, tools and contact details
public/projects/             Project screenshots
```

To add or change a project, edit `lib/content.ts`.
