/**
 * Vendored from dmmulroy/anti-slop at commit 63dbb09f73438e550a6991dc6d778f979ffbf183 (its main
 * on 2026-12-02). The files under rules/, shared/ and vendor/ are copied from that commit's src/,
 * without its tests, and are owned by this repo from here on; anti-slop has no npm package to
 * upgrade them from.
 *
 * Only the generic rules that @cloudflare/oxlint-config does not already enable are registered
 * here. Each rule left out is covered by a preset rule of the same name, so it is not copied twice:
 *
 *     no-array-filter-map                          quality/no-array-filter-map
 *     no-reduce-accumulator-copy                   quality/no-reduce-accumulator-copy
 *     no-chained-type-assertions                   quality/no-chained-type-assertions
 *     no-conditional-empty-object-spread           quality/no-conditional-empty-object-spread
 *     no-known-value-widening                      quality/no-known-value-widening
 *     no-object-parameters                         quality/no-object-parameters
 *     no-reflect-apply                             quality/no-reflect-apply
 *     no-reflect-get                               quality/no-reflect-get
 *     no-unknown-returns                           quality/no-unknown-returns
 *     no-unknown-type-aliases                      quality/no-unknown-type-aliases
 *     no-unsafe-dictionary-type                    quality/no-unsafe-dictionary-type
 *     no-widen-then-assert                         quality/no-widen-then-assert
 *     oxc/no-accumulating-spread (native rule)     oxc/no-accumulating-spread
 *
 * The preset's quality/ plugin is @nkzw/oxlint-config's copy of anti-slop at commit
 * 13909c9e07590f5a85d93c62712259fe14a883f7, so a rule change made between 13909c9e and 63dbb09f
 * reaches this repo only if someone ports it by hand.
 *
 * Effect rules are not vendored: this project does not use Effect.
 */
import { eslintCompatPlugin } from "@oxlint/plugins";

import { noModuleMockingRule } from "./rules/no-module-mocking.ts";
import { noRuntimeTypeofRule } from "./rules/no-runtime-typeof.ts";
import { noForbiddenTermInSymbolNamesRule } from "./rules/no-shape-in-symbol-names.ts";
import { noUnknownParametersRule } from "./rules/no-unknown-parameters.ts";
import { requireReadableSpacingRule } from "./rules/require-readable-spacing.ts";
import { requireSafetyCommentForTypeAssertionRule } from "./rules/require-safety-comment-for-type-assertion.ts";

/** Generic Oxlint rules that the Cloudflare preset does not enable. */
const antiSlopPlugin = eslintCompatPlugin({
	meta: { name: "anti-slop" },
	rules: {
		"no-module-mocking": noModuleMockingRule,
		"no-runtime-typeof": noRuntimeTypeofRule,
		"no-shape-in-symbol-names": noForbiddenTermInSymbolNamesRule,
		"no-unknown-parameters": noUnknownParametersRule,
		"require-readable-spacing": requireReadableSpacingRule,
		"require-safety-comment-for-type-assertion": requireSafetyCommentForTypeAssertionRule,
	},
});

export default antiSlopPlugin;
