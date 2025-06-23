import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "c62r26",
  e2e: {
    // setupNodeEvents(on, config) {
    setupNodeEvents() {
      // implement node event listeners here
    },
  },
  video: true,
  videoCompression: 15,
  screenshotOnRunFailure: true,
  viewportHeight: 850,
  viewportWidth: 1280,
});
