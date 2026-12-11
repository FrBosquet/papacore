/** @type {import('jest').Config} */
export default {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true,
        // Template sources use Obsidian globals (dc, alert...): they are
        // type-checked with templates/src/tsconfig.json (pnpm typecheck:templates)
        diagnostics: { exclude: ['**/templates/src/**'] },
        tsconfig: {
          rootDir: '.',
          target: 'ES2022',
          module: 'ES2022',
          lib: ['ES2022'],
          moduleResolution: 'node',
          esModuleInterop: true,
          strict: true,
          skipLibCheck: true,
          types: ['jest', 'node'],
        },
      },
    ],
  },
  testMatch: [
    '**/__tests__/**/*.ts?(x)',
    '**/?(*.)+(spec|test).ts?(x)'
  ],
  collectCoverageFrom: [
    'src/**/*.ts',
    'templates/src/**/*.ts',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
};
