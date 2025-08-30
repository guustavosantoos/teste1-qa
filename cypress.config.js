const { defineConfig } = require("cypress");
const { faker } = require('@faker-js/faker')

const email = faker.internet.email().toLowerCase() + `.${Date.now()}`
const password = faker.internet.password({ length: 10 })

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "https://bugbank.netlify.app"
  },
});
