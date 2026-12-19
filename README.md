# Warner & Woods

The official site for The Humanity Blueprint books and universe, built with
Next.js, TypeScript, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static hosting

The site is configured for static export. Run:

```bash
npm run build
```

Next.js writes the deployable site to `out/`, including the root `index.html`.
Upload the **contents** of `out/` to the Porkbun hosting document root. Route
pages are exported as directory indexes, for example `books/index.html`.

The Next.js image optimizer is disabled so images are served directly from the
exported files. To preview the built export locally, run `npm run start` after
the build; Wrangler serves it at `http://localhost:8788`.

The homepage MP4 is a large static file. Streaming depends on the hosting
server honoring HTTP byte-range requests (returning `206 Partial Content` for
a `Range` request). Wrangler's local Pages preview does not emulate that
behavior, so verify range support on the deployed host.

## Protected contact form

The contact form uses Cloudflare Turnstile for bot screening and a separate
Cloudflare Worker to verify tokens and send messages through Resend. The Worker
always sends to `john@warnerandwoods.com`; the recipient is not accepted from
the browser.

### Configure and deploy the Worker

1. Create a Turnstile widget for `warnerandwoods.com` and
   `www.warnerandwoods.com`. Add `localhost` if you want to test the widget
   locally.
2. Verify a sender domain/address in Resend and create an API key.
3. Authenticate Wrangler and set the Worker secrets from the repository root:

   ```bash
   npx wrangler login
   npx wrangler secret put TURNSTILE_SECRET_KEY --config worker/wrangler.jsonc
   npx wrangler secret put RESEND_API_KEY --config worker/wrangler.jsonc
   npx wrangler secret put CONTACT_FROM_EMAIL --config worker/wrangler.jsonc
   npm run worker:deploy
   ```

   `CONTACT_FROM_EMAIL` must be a sender address verified by Resend. The Worker
   configuration allows the production domains and localhost; edit
   `ALLOWED_ORIGINS` in `worker/wrangler.jsonc` if your site uses other origins.

4. Copy `.env.example` to `.env.local` and set the public Turnstile site key and
   deployed Worker URL:

   ```dotenv
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-turnstile-site-key
   NEXT_PUBLIC_CONTACT_API_URL=https://your-worker.workers.dev
   ```

5. Rebuild the static site and upload the new contents of `out/`.

### Local contact-form testing

Copy `worker/.dev.vars.example` to `worker/.dev.vars`, then provide development
credentials there. Configure `.env.local` with a Turnstile site key and
`NEXT_PUBLIC_CONTACT_API_URL=http://localhost:8787`. In separate terminals run:

```bash
npm run worker:dev
npm run dev
```

Use a Resend test credential or a dedicated test sender if you intend to test
delivery. Do not commit `.env.local` or `worker/.dev.vars`; both are ignored by
Git.
