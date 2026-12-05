describe('Team Nexus library release 2',()=>{
 it('registers, creates, shares, edits, deletes, updates profile, signs out and signs back in',()=>{
  const email=`nexus.e2e.${Date.now()}@example.com`, password='TestPassword123!';
  cy.visit('/');cy.contains('h1','Your library, organized.');cy.contains('nav button','Sign Up').click();
  cy.contains('label','Full name').find('input').type('Cypress Student');cy.contains('label','Email').find('input').type(email);cy.contains('label','Password').find('input').type(password,{log:false});cy.contains('form button','Sign Up').click();cy.contains('h1','My Library');
  cy.contains('button','+ Add book').click();cy.contains('label','Book title').find('input').type('Cypress Demo Book');cy.contains('label','Author').find('input').type('Demo Author');cy.contains('label','Share in public catalogue').find('input').check();cy.contains('button','Save book').click();cy.contains('td','Cypress Demo Book').should('be.visible');
  cy.contains('nav button','Home').click();cy.contains('td','Cypress Demo Book');cy.contains('nav button','My Library').click();cy.contains('tr','Cypress Demo Book').contains('button','Edit').click();cy.contains('label','Status').find('select').select('Borrowed');cy.contains('button','Save book').click();cy.contains('tr','Cypress Demo Book').should('contain','Borrowed');cy.screenshot('01-book-crud');
  cy.on('window:confirm',()=>true);cy.contains('tr','Cypress Demo Book').contains('button','Delete').click();cy.contains('td','Cypress Demo Book').should('not.exist');
  cy.contains('nav button','My Profile').click();cy.contains('label','Full name').find('input').clear().type('Updated Student');cy.contains('button','Save profile').click();cy.contains('[role=status]','Profile updated');cy.screenshot('02-profile');
  cy.contains('nav button','Users').click();cy.contains('td','Updated Student');cy.contains('nav button','Sign Out').click();cy.contains('nav button','Sign In').click();cy.contains('label','Email').find('input').type(email);cy.contains('label','Password').find('input').type(password,{log:false});cy.contains('form button','Sign In').click();cy.contains('h1','My Library');cy.contains('nav button','My Profile').click();cy.contains('button','Delete account').click();cy.contains('[role=status]','Account deleted');cy.contains('h1','Your library, organized.');
 });
});
