import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { configDefaults } from "vitest/config";

// Relative base: one build works at `/ui/` and at `/<prefix>/ui/` behind a proxy.
// `pnpm dev` proxies API calls to a local tenkai-server (TENKAI_URL).
const tenkai = process.env.TENKAI_URL ?? "http://127.0.0.1:8080";

// The schema validator probes `new Function` on import to choose JIT or
// interpreted checks. Tenkai serves the console with a CSP that forbids eval,
// so the probe always fails and logs a violation. The build answers it
// without trying: interpreted, no eval. A dependency bump that changes the
// probe fails the build rather than bringing the error back.
const PROBE = 'new Function("return false")()';
const noEvalProbe = (): Plugin => {
  let seen = false;
  return {
    name: "no-eval-probe",
    apply: "build",
    buildStart: () => {
      seen = false;
    },
    transform: (code, id) => {
      if (!id.includes("/@ark/util/") || !code.includes("envHasCsp")) {
        return undefined;
      }
      if (!code.includes(PROBE)) {
        throw new Error(`no-eval-probe: ${id} no longer probes with ${PROBE}`);
      }
      seen = true;
      return { code: code.replace(PROBE, "true"), map: null };
    },
    buildEnd: (error) => {
      if (!error && !seen) {
        throw new Error("no-eval-probe: the validator's eval probe was not found");
      }
    },
  };
};

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), noEvalProbe()],
  build: { outDir: "dist", assetsDir: "assets" },
  server: {
    proxy: { "/v1": { target: tenkai, ws: true }, "/healthz": tenkai },
  },
  // perf/ and e2e/ hold Playwright suites (`pnpm perf:load`, `pnpm e2e`), not unit tests.
  test: { exclude: [...configDefaults.exclude, "perf/**", "e2e/**"] },
});
