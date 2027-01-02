import { dev } from "astro";
import { fileURLToPath } from "node:url";

// Run alongside the regular Astro CLI server without replacing it or inheriting its mode.
process.env.FAQ_LOCAL_PREVIEW = "1";
const server = await dev({
  root: fileURLToPath(new URL("../", import.meta.url)),
  server: { host: "127.0.0.1" },
  devToolbar: { enabled: false }
});
console.log(`\nFAQ preview: http://127.0.0.1:${server.address.port}/faqs/\n`);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, async () => {
    await server.stop();
    process.exit(0);
  });
}
