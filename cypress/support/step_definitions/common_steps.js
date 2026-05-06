import { Then, When, After, Before } from 'cypress-cucumber-preprocessor/steps';
import HomePage from '../../page-objects/home_page';
import BasePage from '../../page-objects/base_page';

Then('the page title should be {string}', (expectedTitle) => {
  BasePage.verifyTitle(expectedTitle);
});

When('I click on the {string} link', (pageName) => {
  HomePage.clickOnPageLink(pageName);
});

When('I click on the {string} link with subPage', (pageName) => {
  HomePage.clickOnPageLinkWithSubPages(pageName);
});

Then('I should be redirected to the {string} page', (expectedUri) => {
  cy.url().should('include', expectedUri);
 // cy.screenshot('After clicking link'); 

});

