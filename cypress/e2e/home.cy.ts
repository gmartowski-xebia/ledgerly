describe('Home Page', () => {
  it('should load the home page successfully', () => {
    cy.visit('/')
    cy.contains('Get started by editing')
  })

  it('should have correct title', () => {
    cy.visit('/')
    cy.title().should('not.be.empty')
  })
})
