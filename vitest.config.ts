import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      coverage: {
        provider: 'v8',
        reporter: ['text-summary'],
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          '**/*.test.{ts,tsx}',
          '**/*.stories.{ts,tsx}',
          '**/*.demo.{ts,tsx}',
          '**/demos/**',
          '**/stories/**',
          '**/*generated*'
        ],
        thresholds: {
          statements: 50,
          branches: 52,
          functions: 50,
          lines: 51
        }
      },
      clearMocks: true,
      restoreMocks: true,
      // The interaction suites drive every pattern demo through user-event, which is
      // several times slower on CI runners than locally. The default 5s is too tight
      // for them; a hang still fails, just later.
      testTimeout: 30_000,
      hookTimeout: 30_000
    }
  })
)
