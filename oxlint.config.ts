/**
 * Lint setup: Cloudflare's shared Oxlint preset, plus the six anti-slop rules that the preset
 * does not enable, vendored under tools/oxlint/anti-slop/ (see that folder's index.ts for the
 * source commit and the rules left out).
 *
 * The agent and tool folders are ignored because they hold installed skills and tool state, not
 * code this project owns. The vendored anti-slop folder is ignored because anti-slop's README
 * asks for it: its own rule code would otherwise be linted with the rules it defines.
 */
import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
	extends: [cloudflare],
	env: cloudflare.env,
	ignorePatterns: [
		...cloudflare.ignorePatterns,
		".agents/**",
		".archon/**",
		".beads/**",
		".claude/**",
		".codex/**",
		".cursor/**",
		".gitnexus/**",
		"tools/oxlint/anti-slop/**",
	],
	jsPlugins: [{ name: "anti-slop", specifier: "./tools/oxlint/anti-slop/index.ts" }],
	rules: {
		"anti-slop/no-module-mocking": "error",
		"anti-slop/no-runtime-typeof": "error",
		"anti-slop/no-shape-in-symbol-names": "error",
		"anti-slop/no-unknown-parameters": "error",
		"anti-slop/require-readable-spacing": "error",
		"anti-slop/require-safety-comment-for-type-assertion": "error",
	},
});
