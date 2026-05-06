// Import commands.js using ES2015 syntax:
import './commands'
import 'cypress-mochawesome-reporter/register';


Cypress.on('uncaught:exception', (err, runnable) => {
  console.log('Uncaught exception:', err);
  return false;
});

// Intercepter et modifier les réponses des scripts problématiques
beforeEach(() => {
  // Intercepter les requêtes vers le framework de consentement
  cy.intercept('https://choices.consentframework.com/**', (req) => {
    req.reply({ statusCode: 200, body: '{ "consentGiven": true }' });
  });


});

// Commande personnalisée pour accepter les cookies
Cypress.Commands.add('acceptCookies', () => {
  cy.get('button[id*="accept-cookies"]').click({ force: true });
});




// Fonction utilitaire pour logger des messages dans la console Cypress
Cypress.Commands.add('logMessage', (message) => {
  Cypress.log({
    name: 'console.log',
    message: message,
  });



  
});

afterEach(function () {
  if (this.currentTest.state === 'failed') {
    const screenshotFileName = `failure-${this.currentTest.title}-${Date.now()}`;
    cy.screenshot(screenshotFileName, { capture: 'fullPage' });
    cy.log(`Screenshot taken: ${screenshotFileName}`);
  }
});