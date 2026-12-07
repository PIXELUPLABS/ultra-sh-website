import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The artwork is hand-placed SVG and PNG layers positioned to the pixel by CSS; next/image's
      // wrapper styles and lazy loading would change how they render, so plain <img> is intentional.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // third-party code, kept as shipped
    "src/lib/vendor/**",
  ]),
]);

export default eslintConfig;
