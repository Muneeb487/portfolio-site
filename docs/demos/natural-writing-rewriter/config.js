/* Optional cloud fallback for devices that cannot run the in-browser model.
   Paste your Cloudflare Worker URL below (see workers/ai-rewriter/README.md). Leave empty to skip it. */
window.REWRITER_CONFIG = {
  cloudEndpoint: ''   // e.g. 'https://ai-rewriter.<your-subdomain>.workers.dev'
};
