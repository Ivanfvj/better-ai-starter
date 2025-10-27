declare module "eslint-plugin-turbo" {
  import type { Linter } from "eslint";

  export const configs: {
    recommended: {
      rules: Linter.RulesRecord;
    };
  };
}
