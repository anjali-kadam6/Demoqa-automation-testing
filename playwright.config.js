
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    // Test folder location
    testDir: './tests',

    // Identify test files
    testMatch: '**/*.spec.js',

    // Ignore PageObject, PageAction and BaseLibrary files
    testIgnore: [
        '**/BaseLibrary/**',
        '**/PageObject/**',
        '**/PageAction/**'
    ],

    // Run tests one by one
    fullyParallel: false,

    // Reporter
    reporter: 'html',

    // Browser settings
    use: {
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    },

    // Browser projects
    projects: [

        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },

        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },

        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        }

    ]

});
