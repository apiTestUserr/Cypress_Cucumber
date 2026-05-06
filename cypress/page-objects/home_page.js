class HomePage {
    visit() {
      cy.visit('/');
    }
  
    getPageTitle() {
      return cy.title();
    }
  
     clickOnPageLink(pageName) { 

      
        cy.contains('nav a', pageName, { matchCase: false }) // cy.contains() pour trouver un lien <a> dans un nav qui contient te texte pagename
          .should('be.visible')
          .click();
    
  
  }

  clickOnPageLinkWithSubPages(pageName) { 

      
    cy.contains('nav span', pageName, { matchCase: false }) 
      .should('be.visible')
      .click();


}


  }
  
  export default new HomePage();