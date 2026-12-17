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
        elementNamePattern: ["react", "react-**"],
        groupName: "react-libs",
      },
    ],
    groups: [
      "react-libs",
      "type-import",
      ["value-builtin", "value-external"],
      "type-internal",
      "value-internal",
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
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
