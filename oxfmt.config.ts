import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["/.archive/**"],
  overrides: [
    {
      excludeFiles: ["**/*.json", "**/*.jsonc"],
      files: [
        "**/*.cjs",
        "**/*.cts",
        "**/*.js",
        "**/*.jsx",
        "**/*.mjs",
        "**/*.mts",
        "**/*.ts",
        "**/*.tsx",
      ],
      options: { trailingComma: "all" },
    },
  ],
  printWidth: 80,
  sortImports: {
    customGroups: [
      {
        elementNamePattern: ["@vercel/*", "geist", "geist/*"],
        groupName: "framework-libs",
      },
      {
        elementNamePattern: ["lucide-react", "@radix-ui/*"],
        groupName: "ui-libs",
      },
      {
        elementNamePattern: [
          "@/components",
          "@/components/*",
          "@/components/**",
        ],
        groupName: "app-components",
      },
      {
        elementNamePattern: ["@/lib", "@/lib/*", "@/lib/**"],
        groupName: "app-lib",
      },
    ],
    groups: [
      "type-import",
      "framework-libs",
      "ui-libs",
      ["value-builtin", "value-external"],
      ["type-internal", "type-subpath"],
      ["app-components", "app-lib"],
      ["value-internal", "value-subpath"],
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      "style",
      "unknown",
    ],
    ignoreCase: true,
    internalPattern: ["#/"],
    newlinesBetween: false,
    order: "asc",
    partitionByComment: true,
    partitionByNewline: false,
    sortSideEffects: false,
  },
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: {
    attributes: [],
    functions: ["cn", "clsx", "cva"],
    preserveDuplicates: false,
    preserveWhitespace: false,
    stylesheet: "./src/app/globals.css",
  },
  tabWidth: 2,
  trailingComma: "none",
});
