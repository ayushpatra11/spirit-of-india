# Spirit of India

The official website and booking platform for [spiritofindia.co.in](https://spiritofindia.co.in) — curated tours and travel experiences across India.

## Tech stack

| Layer     | Tech                                   |
| --------- | -------------------------------------- |
| Framework | Next.js 16 (App Router, RSC)           |
| Language  | TypeScript (strict)                    |
| Styling   | Tailwind CSS v4                        |
| Hosting   | Cloudflare Pages + Workers             |
| Database  | Cloudflare D1 (SQLite via Drizzle ORM) |
| Storage   | Cloudflare R2                          |
| Payments  | Stripe                                 |

## Getting started

```bash
# Install dependencies
npm install

# Copy env file and fill in values
cp .env.example .env.local

# Run local dev server
npm run dev

# Run with Cloudflare bindings (D1, R2, KV emulated by Wrangler)
npm run cf:preview
```

See [CLAUDE.md](./CLAUDE.md) for the full developer guide including Cloudflare onboarding steps, DB migrations, and CI/CD details.

## Deployment

Pushes to `main` automatically deploy to production via GitHub Actions.  
PRs automatically get a Cloudflare Pages preview URL.

## License

Private — all rights reserved.
