import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'

export default [
	{
		ignores: [
			'**/dist/',
			'**/node_modules/',
			'**/.next/',
			'**/coverage/',
			'**/build/',
			'packages/api-client/src/generated/**'
		]
	},
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ['**/*.js'],
		languageOptions: { sourceType: 'commonjs', globals: globals.node }
	},
	{
		files: [
			'src/**/*.{js,ts}',
			'tests/**/*.{js,ts}',
			'packages/*/src/**/*.{js,ts}'
		],
		languageOptions: { globals: globals.node }
	},
	
	{
		files: [
			'src/**/*.{js,ts}',
			'tests/**/*.{js,ts}',
			'packages/*/src/**/*.{js,ts}'
		],
		rules: {
			'@typescript-eslint/no-unused-vars': 'error',
			'@typescript-eslint/no-empty-object-type': 'off',
			'no-console': 'error'
		}
	}
]
