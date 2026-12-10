const { nxE2EPreset } = require('@nx/cypress/plugins/cypress-preset');
const { defineConfig } = require('cypress');
module.exports = defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, {
      cypressDir: 'src',
      bundler: 'vite',
      webServerCommands: {
        default: process.env['CI']
          ? 'npx nx run @org/rtk.query.implementation.ui:preview'
          : 'npx nx run @org/rtk.query.implementation.ui:dev',
        production: 'npx nx run @org/rtk.query.implementation.ui:preview',
      },
      ciWebServerCommand: 'npx nx run @org/rtk.query.implementation.ui:preview',
      ciBaseUrl: 'http://localhost:4300',
    }),
    baseUrl: process.env['CI']
      ? 'http://localhost:4300'
      : 'http://localhost:4200',
  },
});
