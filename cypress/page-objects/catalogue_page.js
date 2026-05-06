class CataloguePage {



    clickOnSubCategory(subCategory) {
        cy.contains(subCategory).click();
      }
    

    
  }
  
  export default new CataloguePage();