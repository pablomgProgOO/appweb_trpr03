describe('Tests d\'acceptation - Role Lead', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login')
    cy.get('input[type="email"]', { timeout: 8000 }).should('exist')
    cy.get('input[type="email"]').type('lead@test.com')
    cy.get('input[type="password"]').type('test')
    cy.get('button').click()
    cy.contains('Accueil')
  })

  it('Accéder à la liste des bogues vide', () => {
    cy.contains('Liste').should('exist')
    cy.contains('Liste').click()

    cy.get('h1').should('contain', 'Liste de bogues')

    cy.get('p').should('contain', 'Aucun bogue.')
  })

  it('Créer un testeur via le formulaire', () => {
    cy.contains('Testeurs').click()
    const email = `testeur${Date.now()}@test.com`
    cy.get('input[type="email"]').type(email)
    cy.get('input[type="text"]').type('Nouveau QA')
    cy.get('input[type="password"]').type('1234')
    cy.contains('Créer le compte testeur').click()
    cy.get('li').should('contain', email)
  })

  it('Supprimer un testeur', () => {
    cy.contains('Testeurs').click()
    const email = `qa${Date.now()}@test.com`
    cy.get('input[type="email"]').type(email)
    cy.get('input[type="text"]').type('Testeur à supprimer')
    cy.get('input[type="password"]').type('1234')
    cy.contains('Créer le compte testeur').click()
    cy.contains('Supprimer').click()
    cy.contains(email).should('not.exist')
  })

  it('Changement du boutton de bloquer la création de bogues', () => {
    cy.contains('Profile').click()
    cy.contains('Accueil').click()
    cy.contains('Bloquer la création de bogues').click()
    cy.contains('Débloquer la création de bogues').should('exist')
  })

  it('Déclencher une alerte critique', () => {
    cy.contains('Profile').click()
    cy.contains('Accueil').click()
    cy.contains('Déclencher une alerte critique').click()
    cy.contains('Alerte critique : un bogue bloquant est en cours de traitement.').should('exist')
    cy.contains('Réinitialiser').click()
    cy.contains('Alerte critique : un bogue bloquant est en cours de traitement.').should(
      'not.exist'
    )
  })
})
