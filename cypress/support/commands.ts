/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
declare global {
  namespace Cypress {
    interface Chainable {
      dataAnalyzerModal: () => Chainable<JQuery<HTMLElement>>;
      drawPolygon: () => Chainable<void>;
      currentConditionDetailModal: () => Chainable<JQuery<HTMLElement>>;
    }
  }
}

Cypress.Commands.add("dataAnalyzerModal", () => {
  return cy.get("section[id='data-analyzer-modal']");
});

Cypress.Commands.add("currentConditionDetailModal", () => {
  return cy.get("div[id='currentConditionDetailModal']");
});

Cypress.Commands.add("drawPolygon", () => {
  cy.dataAnalyzerModal().find("button").contains("Draw Polygon").click();
  cy.dataAnalyzerModal().contains("Draw the Polygon");
  cy.dataAnalyzerModal().contains(
    "Select any location to start draw polygon. Double click to finish it",
  );
  cy.get("#map-root")
    .click(500, 500)
    .click(505, 500)
    .click(505, 505)
    .click(500, 500);
  cy.dataAnalyzerModal().contains("Confirm the selected polygon?");
  cy.dataAnalyzerModal().find("button").contains("Yes").click();
});

export {};
