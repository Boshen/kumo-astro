import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    printWidth: 80,
    sortPackageJson: false,
    ignorePatterns: [
      // Prettier did not format these file types here either.
      "**/*.{astro,hbs,html,jsonc,mdx,mjs,yaml,yml}",
      // Generated files.
      "**/.astro/**",
      "**/CHANGELOG.md",
      "**/theme-{fedramp,kumo}.css",
      "packages/kumo-docs-astro/dist.md",
      "packages/kumo-screenshot-worker/worker-configuration.d.ts",
    ],
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [
      ...cloudflare.ignorePatterns,
      // Oxlint ends the frontmatter at the first `---`, but these pages have
      // template strings that contain `---`, so it cannot parse them.
      "packages/kumo-studio/src/pages/blocks/*.astro",
    ],
    // The registry-based rules read files that `pnpm --filter @cloudflare/kumo build` generates.
    jsPlugins: ["./packages/kumo/lint/kumo-plugin.js"],
    categories: {
      correctness: "error",
    },
    options: {
      typeAware: true,
      // `pnpm typecheck` runs `tsc` and `astro check` as a separate CI step.
      typeCheck: false,
      // Some existing comments name rules that are off below.
      reportUnusedDisableDirectives: "off",
    },
    rules: {
      "kumo/no-cross-package-imports": "error",
      "kumo/no-primitive-colors": "error",
      "kumo/no-tailwind-dark-variant": "error",

      // `value != null` is used on purpose to check for both null and undefined.
      "eslint/eqeqeq": ["error", "always", { null: "ignore" }],

      // Style only. Enabling these rewrites hundreds of lines, and many of the
      // files are merged from cloudflare/kumo.
      "eslint/curly": "off",
      "eslint/no-useless-assignment": "off",
      "eslint/prefer-const": "off",
      "import/consistent-type-specifier-style": "off",
      "import/no-namespace": "off",
      "quality/no-array-filter-map": "off",
      "quality/no-conditional-empty-object-spread": "off",
      "react/display-name": "off",
      "react/no-children-prop": "off",
      "react/no-unescaped-entities": "off",
      "typescript/array-type": "off",
      "unicorn/catch-error-name": "off",
      "unicorn/consistent-function-scoping": "off",
      "unicorn/no-typeof-undefined": "off",
      "unicorn/numeric-separators-style": "off",
      "unicorn/prefer-dom-node-append": "off",
      "unicorn/prefer-import-meta-properties": "off",
      "unicorn/prefer-node-protocol": "off",
      "unicorn/prefer-number-properties": "off",
      "unicorn/prefer-set-has": "off",
      "unicorn/prefer-single-call": "off",
      "unicorn/text-encoding-identifier-case": "off",

      // The library avoids newer runtime APIs in its published output.
      "unicorn/prefer-at": "off",
      "unicorn/prefer-string-replace-all": "off",

      // Registry data, Figma nodes and component props are loosely typed or
      // asserted today. Typing them needs its own review.
      "@nkzw/no-instanceof": "off",
      "quality/no-chained-type-assertions": "off",
      "quality/no-unknown-returns": "off",
      "quality/no-unsafe-dictionary-type": "off",
      "typescript/no-empty-object-type": "off",
      "typescript/no-explicit-any": "off",
      "typescript/no-non-null-assertion": "off",
      "typescript/no-require-imports": "off",
      "typescript/no-unnecessary-type-assertion": "off",
      "typescript/no-unsafe-argument": "off",
      "typescript/no-unsafe-assignment": "off",
      "typescript/no-unsafe-call": "off",
      "typescript/no-unsafe-function-type": "off",
      "typescript/no-unsafe-member-access": "off",
      "typescript/no-unsafe-return": "off",
      "typescript/no-unsafe-type-assertion": "off",
      "typescript/switch-exhaustiveness-check": "off",
      "typescript/use-unknown-in-catch-callback-variable": "off",

      // React Compiler rules and effect dependencies. Fixing these changes
      // render behavior, so each one needs its own review.
      "react/exhaustive-deps": "off",
      "react/immutability": "off",
      "react/purity": "off",
      "react/refs": "off",
      "react/set-state-in-effect": "off",
      "react/static-components": "off",
      "react/use-memo": "off",

      // Async event handlers and `new Promise((r) => setTimeout(r))` are common here.
      "eslint/no-promise-executor-return": "off",
      "typescript/no-misused-promises": "off",

      // False positives: `export *` from Base UI, and buttons that take `type`
      // from props.
      "import/export": "off",
      "react/button-has-type": "off",
    },
    overrides: [
      {
        files: ["**/*.astro"],
        // TypeScript already reports undefined names in `astro check`.
        rules: { "eslint/no-undef": "off" },
      },
      {
        files: ["**/*.test.{ts,tsx}"],
        rules: {
          "typescript/no-meaningless-void-operator": "off",
          "vitest/expect-expect": "off",
          "vitest/no-conditional-expect": "off",
          // Assertions are awaited together with `Promise.all`.
          "vitest/require-awaited-expect-poll": "off",
          "vitest/require-mock-type-parameters": "off",
          "vitest/require-to-throw-message": "off",
        },
      },
      {
        files: ["packages/kumo/**"],
        rules: {
          "kumo/enforce-variant-standard": "error",
          "kumo/no-deprecated-props": "error",
          "jsx-a11y/aria-proptypes": "error",
          "jsx-a11y/control-has-associated-label": "warn",
          "jsx-a11y/interactive-supports-focus": "error",
          "jsx-a11y/no-autofocus": "off",
          "jsx-a11y/no-interactive-element-to-noninteractive-role": "error",
          "jsx-a11y/no-noninteractive-element-interactions": "error",
          "jsx-a11y/no-noninteractive-element-to-interactive-role": "error",
          "jsx-a11y/no-static-element-interactions": "error",
        },
      },
      {
        // Changing these tags would change the DOM that consumers style against.
        files: [
          "packages/kumo/src/components/loader/loader.tsx",
          "packages/kumo/src/components/resizable/resizable.tsx",
          "packages/kumo/src/components/toggle-group/toggle-group.tsx",
        ],
        rules: { "jsx-a11y/prefer-tag-over-role": "off" },
      },
      {
        files: [
          "packages/kumo-docs-astro/**",
          "packages/kumo-figma/**",
          "packages/kumo-studio/**",
        ],
        rules: { "typescript/restrict-template-expressions": "off" },
      },
      {
        // Demos use placeholder links and controls to show a component's states.
        files: [
          "packages/kumo-docs-astro/src/components/demos/**",
          "packages/kumo-studio/src/components/demos/**",
        ],
        rules: {
          "jsx-a11y/anchor-has-content": "off",
          "jsx-a11y/anchor-is-valid": "off",
          "jsx-a11y/click-events-have-key-events": "off",
          "jsx-a11y/control-has-associated-label": "off",
          "jsx-a11y/no-static-element-interactions": "off",
          "react/jsx-no-target-blank": "off",
        },
      },
      {
        // Mirrors the React Switch, which also uses `dark:` for its track colors.
        files: ["packages/kumo-astro/src/components/Switch.astro"],
        rules: { "kumo/no-tailwind-dark-variant": "off" },
      },
      {
        // Written for the Figma sandbox, where `var` and `@ts-ignore` work
        // around missing globals and typings.
        files: ["packages/kumo-figma/**"],
        rules: {
          "eslint/no-var": "off",
          "eslint/object-shorthand": "off",
          "eslint/prefer-arrow-callback": "off",
          "typescript/ban-ts-comment": "off",
          "unicorn/prefer-string-raw": "off",
        },
      },
    ],
  },
});
