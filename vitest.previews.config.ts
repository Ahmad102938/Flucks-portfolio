import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Only for `npm run email:previews`: renders email screenshots, not a test
export default defineConfig({
    resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
    esbuild: { jsx: "automatic" },
    test: { environment: "node", include: ["scripts/email-previews.preview.tsx"] },
});
