class BasePage {


    verifyTitle(expectedTitle) {
        cy.title().should('eq', expectedTitle);
    }


    verifyCheckboxIsChecked(category) {
        const categoryMapping = {
          'Séries': 'EPS',
          'Long-métrage': 'MOV',
          'Court-métrage': 'SHORT',
          'OAV': 'OAV',
          'Animation japonaise': 'animation_japonaise',
          'Animation franco-belge': 'animation_franco-belge',
          'Jeunesse': 'jeunesse'
        };
    
        const dataItemId = categoryMapping[category];
    
        if (!dataItemId) {
          throw new Error(`Catégorie non reconnue: ${category}`);
        }
    
        cy.get('[data-testid="category"]').should('be.visible');
    
        cy.get(`[data-testid="category"] [data-item-id="${dataItemId}"]`)
          .should('have.attr', 'data-item-checked', 'true', { timeout: 10000 })
          .and('be.visible');
    

        cy.log(`Vérification de la case à cocher pour: ${category}`);
      }
    



  }
  
  export default new BasePage();