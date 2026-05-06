import { Then } from 'cypress-cucumber-preprocessor/steps';
import NewOnADNPage from '../../page-objects/new_on_adn_page';
import BasePage from '../../page-objects/base_page';



Then('I should see a list of new anime content', () => {
    NewOnADNPage.getNewContentList().should('be.visible');
    NewOnADNPage.getAnimeCards().should('have.length.gt', 0);
  });



  