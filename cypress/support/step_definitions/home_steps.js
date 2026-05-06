import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import HomePage from '../../page-objects/home_page';

Given('I am on the home page', () => {
  HomePage.visit();
});



Then('I should see the login button', () => {
  HomePage.getAllSubPageLinks().contains('Login', { matchCase: false }).should('be.visible');
});