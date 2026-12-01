import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts",
      "undo-toast": "src/ui/undo-toast.tsx",
      toast: "src/ui/toaster.tsx",
      command: "src/ui/command.tsx",
      markdown: "src/ui/markdown.tsx",
    },
    format: ["esm"],
    dts: true,
    target: "es2022",
    // Next.js App Router: komponentit ovat asiakaskomponentteja.
    banner: { js: '"use client";' },
    external: [
      "react",
      "react-dom",
      "sonner",
      "radix-ui",
      "lucide-react",
      "cmdk",
      "react-markdown",
      "remark-gfm",
      "@tanstack/react-table",
    ],
  },
  {
    // Palvelinkomponenteissa käytettävät apurit: ei "use client" -banneria.
    entry: { utils: "src/utils.ts" },
    format: ["esm"],
    dts: true,
    target: "es2022",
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
