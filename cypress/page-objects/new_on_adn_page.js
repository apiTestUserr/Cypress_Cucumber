class NewOnADNPage {


    getNewContentList() {
        return cy.get('div').filter(':contains("Nouveautés")').parent();
    }
    
 

    getAnimeCards() {
        return this.getNewContentList().find('div > div > div').filter(':visible');
    }




    
  }
  
  export default new NewOnADNPage();