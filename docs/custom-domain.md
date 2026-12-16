# BookForge custom domain

Connected 6 November 2026. Namecheap remains the registrar; Cloudflare is authoritative DNS. Zone bookforge.ink is active.

Both https://bookforge.ink and https://www.bookforge.ink route to the existing bookforge-publishing-studio Worker. The primary canonical and social metadata origin is https://bookforge.ink. Cloudflare provisions HTTPS for the custom domains. The workers.dev address remains available.

Production domain routes and public origin are declared in vite.config.ts and emitted into dist/server/wrangler.json when building. This keeps future deployments from dropping the custom domains or restoring the old sharing URL.

Deploy from the project directory:

```powershell
$env:SITE_INDEXABLE = 'true'
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw "Build failed." }
Remove-Item Env:SITE_INDEXABLE
npx.cmd wrangler deployments list --config dist/server/wrangler.json
if ($LASTEXITCODE -ne 0) { throw "Check Cloudflare access to the existing BookForge Worker." }
npx.cmd wrangler deploy --config dist/server/wrangler.json --keep-vars
if ($LASTEXITCODE -ne 0) { throw "Deployment failed." }
node scripts/check-release.mjs
```

The approved public release uses SITE_INDEXABLE=true at build time. Keep the default false for private previews. Local .env.local retains its localhost URL. Domain connection does not configure the domain's mailbox or Resend sender verification.
