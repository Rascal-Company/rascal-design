import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: { index: "src/index.ts", "undo-toast": "src/ui/undo-toast.tsx" },
    format: ["esm"],
    dts: true,
    clean: true,
    target: "es2022",
    // Next.js App Router: komponentit ovat asiakaskomponentteja.
    banner: { js: '"use client";' },
    external: ["react", "react-dom", "sonner", "radix-ui", "lucide-react"],
  },
  {
    entry: {
      "cli/check": "scripts/check-design-system.ts",
      "cli/codemod": "scripts/codemod-cli.ts",
    },
    format: ["esm"],
    dts: { entry: { "cli/check": "scripts/check-design-system.ts" } },
    platform: "node",
    target: "node20",
    banner: { js: "#!/usr/bin/env node" },
  },
]);
