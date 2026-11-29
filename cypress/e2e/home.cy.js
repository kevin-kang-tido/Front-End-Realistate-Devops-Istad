describe('Dwellora home page', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('shows the brand, hero and all four listings', () => {
    cy.get('.nav .brand').should('contain', 'Dwellora');
    cy.get('h1').should('contain', 'Discover Spaces');
    cy.get('.card').should('have.length', 4);
  });

  it('filters listings by location', () => {
    cy.get('.search select').eq(0).select('Chicago, Illinois');
    cy.get('.search-btn').click();
    cy.get('.card').should('have.length', 1).and('contain', 'Prairie Stone House');
  });

  it('filters listings by property type', () => {
    cy.get('.search select').eq(1).select('House');
    cy.get('.search-btn').click();
    cy.get('.card').should('have.length', 2);
  });

  it('filters listings by price range', () => {
    cy.get('.search select').eq(2).select('$5,000+');
    cy.get('.search-btn').click();
    cy.get('.card').should('have.length', 1).and('contain', 'Alpine Pool Chalet');
  });

  it('shows an empty state when nothing matches, and can reset', () => {
    cy.get('.search select').eq(0).select('Miami, Florida');
    cy.get('.search select').eq(2).select('$1,000 - $3,000');
    cy.get('.search-btn').click();
    cy.get('.card').should('not.exist');
    cy.get('.empty').should('contain', 'No properties match your search');
    cy.contains('.empty button', 'Show all').click();
    cy.get('.card').should('have.length', 4);
  });

  it('clears active filters with "Clear filters"', () => {
    cy.get('.search select').eq(1).select('Villa');
    cy.get('.search-btn').click();
    cy.get('.card').should('have.length', 1);
    cy.contains('button', 'Clear filters').click();
    cy.get('.card').should('have.length', 4);
  });

  it('adds and removes favorites and updates the heart counter', () => {
    cy.get('.heart-count').should('not.exist');
    cy.get('.card .fav').eq(0).click();
    cy.get('.heart-count').should('have.text', '1');
    cy.get('.card .fav').eq(1).click();
    cy.get('.heart-count').should('have.text', '2');
    cy.get('.card .fav').eq(0).should('have.attr', 'aria-label', 'Remove from favorites').click();
    cy.get('.heart-count').should('have.text', '1');
  });

  it('shows the app version in the footer', () => {
    cy.get('.footer').should('contain', 'version');
  });
});
