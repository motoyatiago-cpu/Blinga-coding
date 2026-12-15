// Vinext 1.x imports the Workers-only tracing hook in production builds.
// Use the same Node adapter as Vinext's own prerenderer. This does not mock
// requests, the Worker entry point, database bindings or rendered output.
const loader = new URL("./build/prerender-cloudflare-loader.js", import.meta.resolve("vinext"));
const { registerPrerenderCloudflareLoader } = await import(loader.href);
registerPrerenderCloudflareLoader();
