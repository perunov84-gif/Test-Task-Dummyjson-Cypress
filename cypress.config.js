const { defineConfig } = require("cypress");

module.exports = defineConfig({
  env: {
    username: process.env.DUMMYJSON_USERNAME,
    password: process.env.DUMMYJSON_PASSWORD,
  },
  e2e: {
    baseUrl: "https://dummyjson.com",
    supportFile: false,
  },
  pageLoadTimeout: 120000,
  video: false,
  screenshotOnRunFailure: false
});
