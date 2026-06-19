import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// OpenNext adapter config for Cloudflare Workers.
// Defaults are fine for this app. To enable the incremental cache via R2,
// import a cache implementation here and uncomment the r2_buckets binding in
// wrangler.jsonc — see https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig();
