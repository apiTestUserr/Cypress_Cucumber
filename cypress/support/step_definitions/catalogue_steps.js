
import { When , Then } from 'cypress-cucumber-preprocessor/steps';

import CataloguePage from '../../page-objects/catalogue_page';

import BasePage from '../../page-objects/base_page';

When('I click on {string} in the sub-menu', (subCategory) => {
    CataloguePage.clickOnSubCategory(subCategory);
  });
  
  Then('the checkbox for {string} should be checked', (category) => {
    BasePage.verifyCheckboxIsChecked(category);
  });