import js from '@eslint/js'
import hooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import { defineConfig, globalIgnores } from 'eslint/config'
import ts from 'typescript-eslint'

export default defineConfig(
  globalIgnores(['**/dist', '**/uploads*', 'test-results', 'playwright-report', 'backups']),
  js.configs.recommended,
  ts.configs.recommendedTypeChecked,
  { languageOptions: { parserOptions: { projectService: { allowDefaultProject: ['*.js', '*.ts', 'server/*.ts', 'web/*.ts'] }, tsconfigRootDir: import.meta.dirname } } },
  { files: ['web/src/**'], ...hooks.configs.flat['recommended-latest'] },
  {
    // supertest replies are untyped JSON.
    files: ['server/test/**', 'e2e/**'],
    rules: Object.fromEntries(['no-unsafe-assignment', 'no-unsafe-member-access', 'no-unsafe-argument', 'no-unsafe-call', 'no-unsafe-return'].map((rule) => [`@typescript-eslint/${rule}`, 'off'])),
  },
  { files: ['*.js', '*.config.ts', '*/*.config.ts', 'scripts/*.mjs'], ...ts.configs.disableTypeChecked },
  { files: ['scripts/*.mjs'], languageOptions: { globals: globals.node } },
)
