import { defineConfig } from 'vitest/config';

// Checks the built site in dist/, so it runs after `pnpm build`.
export default defineConfig({
  test: {
    include: ['tests/build-output/**/*.test.mjs'],
  },
});
