import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// eslint-config-next 16 ships flat configs, so they are used directly (no FlatCompat)
const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    // React Compiler advisories. They flag working animation code (preloader, clock, background
    // lines) whose rewrite could change motion timing, so they warn instead of failing the build.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
    },
  },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", ".remember/**", ".playwright-mcp/**"] },
];

export default eslintConfig;
