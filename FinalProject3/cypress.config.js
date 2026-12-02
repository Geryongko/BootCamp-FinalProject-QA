const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const mochawesome = require("cypress-mochawesome-reporter/plugin");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://opensource-demo.orangehrmlive.com",
    specPattern: "features/**/*.feature",
    supportFile: "support/e2e.js",
    testIsolation: true,
    screenshotOnRunFailure: false,
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    video: false,
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "reports",
      reportFilename: "orangehrm-ui-automation",
      html: true,
      json: true,
      overwrite: true,
      removeJsonsFolderAfterMerge: false,
      charts: true,
      embeddedScreenshots: true,
      inlineAssets: true,
    },
    env: {
      demoUsername: process.env.CYPRESS_DEMO_USERNAME,
      demoPassword: process.env.CYPRESS_DEMO_PASSWORD,
      stepDefinitions: ["step_definitions/**/*.js"],
    },
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        }),
      );
      mochawesome(on);
      return config;
    },
  },
});
