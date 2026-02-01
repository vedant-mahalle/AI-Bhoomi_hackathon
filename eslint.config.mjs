/** @type {import("eslint").Linter.FlatConfig[]} */
import nextConfig from "eslint-config-next"

const config = [
	{
		ignores: [
			"AI-cli/**",
			"AI-cli-backup/**",
			"LegalMind/**",
			"**/*.zip",
		],
	},
	...nextConfig,
]

export default config
