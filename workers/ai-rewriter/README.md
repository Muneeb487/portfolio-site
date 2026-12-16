# AI Writing Improver: free Cloud fallback (Cloudflare Workers AI)

The writing tool runs its AI in the visitor's browser. Phones and older laptops cannot run that model, so this small worker gives them a cloud AI instead. It uses the Cloudflare **free plan** (10,000 Neurons a day, about 250,000 words of output with the default model). When the daily allowance is used up, requests simply fail and the tool falls back to Quick rules. On the free plan nothing is ever charged.

## Setup in the browser (about 5 minutes, no coding)

1. Sign up for free at **dash.cloudflare.com** and verify your email.
2. In the left menu open **Compute → Workers & Pages** (older menus call it **Workers & Pages**), then **Create → Create Worker** ("Start with Hello World").
3. Name it `ai-rewriter` and click **Deploy**.
4. Click **Edit code**. Delete everything in the editor, paste the whole of [`src/index.js`](src/index.js), and click **Deploy**.
5. Go back to the worker, open **Settings → Bindings → Add binding → Workers AI**. Set the variable name to `AI` (capital letters) and save.
6. In **Settings → Variables and Secrets**, add a text variable `ALLOWED_ORIGINS` with the value `https://muneeb487.github.io`. Optional: `MODEL` (default `@cf/google/gemma-4-26b-a4b-it`) and `FALLBACK_MODEL` (default `@cf/meta/llama-3.1-8b-instruct-fp8`).
7. Copy the worker address shown at the top, like `https://ai-rewriter.yourname.workers.dev`.
8. Put that address in `public/demos/natural-writing-rewriter/config.js` and `docs/demos/natural-writing-rewriter/config.js` as `cloudEndpoint`, or just send it to Claude in the project thread.

## Setup with the command line (optional)

```bash
npm i -g wrangler
wrangler login
cd workers/ai-rewriter
wrangler deploy
```

## Notes

- Only the origins in `ALLOWED_ORIGINS` (plus localhost) can call the worker. Each request is capped at 800 words; the site sends long text in parts.
- To limit each visitor to 20 requests a minute, uncomment the `[[ratelimits]]` block in `wrangler.toml` (command-line deploy) or add a Rate limiting binding named `LIMITER` in the dashboard.
- The prompt only asks for clearer, more natural writing that keeps meaning, names and numbers. Text is not stored by the worker.
- `src/index.js` is generated. Edit `handler.js` or the site's `prompt.js`, then run `node build.mjs`.
- Models and free limits change. Check the current list at developers.cloudflare.com/workers-ai/models and pricing at developers.cloudflare.com/workers-ai/platform/pricing.

## More free providers (Groq, Cerebras, Mistral, OpenRouter, GitHub Models)

The worker tries providers in order and moves to the next one when a provider is out of free requests or fails. Cloudflare Workers AI (above) is the last stop. A provider with no key is skipped, so add only the ones you want.

1. Make a free account and an API key at the provider's site:
   - Groq: console.groq.com
   - Cerebras: cloud.cerebras.ai
   - Mistral: console.mistral.ai (the free tier asks you to allow training on your data)
   - OpenRouter: openrouter.ai (free models only, about 50 requests a day)
   - GitHub Models: a GitHub personal access token with the `models:read` permission
2. In the worker open **Settings → Variables and Secrets**, add each key as a **Secret** with exactly these names: `GROQ_API_KEY`, `CEREBRAS_API_KEY`, `MISTRAL_API_KEY`, `OPENROUTER_API_KEY`, `GITHUB_TOKEN`. Never put keys in the website files.
3. Paste the new `src/index.js` into the worker editor and deploy again.
4. Optional variables: `PROVIDERS` (order, default `groq,cerebras,mistral,openrouter,github,cloudflare`) and `<NAME>_MODEL`, for example `GROQ_MODEL`, if a provider retires a model.

Free limits and model names change often; check each provider's page. The response includes a `model` field such as `groq:llama-3.3-70b-versatile` so you can see which one answered.

## Showing the tool on Blogger

Blogger pages are plain HTML, so the simplest safe way is to embed the tool in a frame. In a Blogger post or page choose **HTML view** and paste:

```html
<iframe src="https://muneeb487.github.io/portfolio-site/demos/natural-writing-rewriter/index.html"
  title="AI Writing Improver" style="width:100%;height:1100px;border:0;border-radius:12px" loading="lazy" allow="clipboard-write"></iframe>
```

API keys stay in the worker, never in Blogger. Since the frame loads from `muneeb487.github.io`, that origin in `ALLOWED_ORIGINS` is all the worker needs.
