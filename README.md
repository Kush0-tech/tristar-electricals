# Tri Star Electricals

Static site (`public/`) + Vercel serverless functions (`api/`, `lib/`) with a content admin at `/admin`.

- Content and media are stored in Vercel Blob (`BLOB_READ_WRITE_TOKEN`).
- Admin login uses the `ADMIN_PASSWORD` environment variable.
- Output directory is `public` (see `vercel.json`).
