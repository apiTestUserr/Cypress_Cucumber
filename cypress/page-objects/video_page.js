class VideoPage {
    getFirstVideo() {
      return cy.get('.sc-593aa08f-5.sc-979a782f-4.hEYays').first().click();
    }
  
    getVideoByIndex(index) {
      cy.get('.sc-593aa08f-5.sc-979a782f-4.hEYays', { timeout: 20000 }) // Augmente le timeout à 20 secondes
        .should('be.visible')
        .eq(index)
        .click();
    }

    filterByCategory(identifier, isId = true) {
      if (isId) {
        cy.get(`#${identifier}`).check({ force: true });
      } else {
        
        cy.contains(identifier)
          .parent() 
          .find('input[type="checkbox"]') 
          .check({ force: true }); 
      }
    }
    
    
    

    verifyEpisodesList() {
      cy.get('.sc-593aa08f-0.sc-45ef3f75-0.eJBcuO.cKzLgL')
        .should('be.visible');
    }


    selectEpisodeByIndex(index) {
      cy.get('.sc-593aa08f-0.sc-45ef3f75-0.eJBcuO.cKzLgL')
        .eq(index) 
        .click(); 
    }


    isEpisodePlaying() {
      cy.get('video') 
        .should('have.prop', 'paused', false) 
        .and('have.prop', 'currentTime').should('be.gt', 0); 
    }
        

    
  }


  
  
  export default new VideoPage();