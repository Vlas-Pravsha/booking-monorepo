import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";

export default defineConfig({
  env: {
    browser: true,
  },
  extends: [core, react, next],
  rules: {
    "func-style": "off",
    "import/no-relative-parent-imports": "off",
    "max-statements": "off",
    "node/callback-return": "off",
    "oxc/no-barrel-file": "off",
    "promise/avoid-new": "off",
    "promise/param-names": "off",
    "promise/prefer-await-to-then": "off",
    "react/no-array-index-key": "off",
    "react_perf/jsx-no-new-function-as-prop": "off",
  },
});
