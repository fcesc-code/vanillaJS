const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // no baseUrl: Cypress serves the files of this folder by itself
    video: false
  }
});
