describe('Tests d’acceptation – Rôle Testeur (QA)', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login')
    cy.get('input[type="email"]', { timeout: 8000 }).should('exist')
    cy.get('input[type="email"]').type('test@test.com')
    cy.get('input[type="password"]').type('test')
    cy.get('button').click()
    cy.contains('Accueil') // attend que la page se charge
  })

  it('Créer un nouveau bogue', () => {
    cy.contains('Ajouter bogue').click()

    cy.get('input').eq(0).type('Erreur visuelle critique')
    cy.get('select').eq(0).select('Visuel')
    cy.get('select').eq(1).select('PC')
    cy.get('select').eq(2).select('haut')
    cy.get('textarea').type('Problème majeur sur l’affichage du menu.')
    cy.get('select').eq(3).select('private')
    cy.contains('Envoyer bogue').click()
    cy.contains('Bogue publié').should('exist')
  })

  it('Modifier la priorité d’un bogue', () => {
    cy.contains('Ajouter bogue').click()

    cy.get('input').eq(0).type('Bloquant total - crash')
    cy.get('select').eq(0).select('Gameplay')
    cy.get('select').eq(1).select('Xbox')
    cy.get('select').eq(2).select('haut')
    cy.get('textarea').type('Le jeu plante lors de la sélection du personnage.')
    cy.get('select').eq(3).select('public')
    cy.get('input[type="checkbox"]').check()
    cy.contains('Envoyer bogue').click()
    cy.contains('Liste').click()
    cy.get('.bug-card', { timeout: 5000 }).first().click()
    cy.get('select#priority').select('moyen')
    cy.contains('Mettre à jour').click()
    cy.contains('Priorité mise à jour.')
  })

  it('Fermer un bogue', () => {
    cy.contains('Ajouter bogue').click()

    cy.get('input').eq(0).type('Bloquant total - crash')
    cy.get('select').eq(0).select('Gameplay')
    cy.get('select').eq(1).select('Xbox')
    cy.get('select').eq(2).select('haut')
    cy.get('textarea').type('Le jeu plante lors de la sélection du personnage.')
    cy.get('select').eq(3).select('public')
    cy.contains('Envoyer bogue').click()
    cy.contains('Liste').click()
    cy.get('.bug-card', { timeout: 5000 }).first().click()
    cy.contains('Fermer le bogue').click()
    cy.contains('Le bogue a été fermé.')
  })

  it('Marquer un bogue comme bloquant à la création', () => {
    cy.contains('Ajouter bogue').click()

    cy.get('input').eq(0).type('Bloquant total - crash')
    cy.get('select').eq(0).select('Gameplay')
    cy.get('select').eq(1).select('Xbox')
    cy.get('select').eq(2).select('haut')
    cy.get('textarea').type('Le jeu plante lors de la sélection du personnage.')
    cy.get('select').eq(3).select('public')
    cy.get('input[type="checkbox"]').check()
    cy.contains('Envoyer bogue').click()
    cy.on('window:alert', (txt) => {
      expect(txt).to.contains('Bug submitted!')
    })
  })

  it(' Accéder à la vue détaillée d’un bogue', () => {
    cy.contains('Ajouter bogue').click()

    cy.get('input').eq(0).type('Bloquant total - crash')
    cy.get('select').eq(0).select('Gameplay')
    cy.get('select').eq(1).select('Xbox')
    cy.get('select').eq(2).select('haut')
    cy.get('textarea').type('Le jeu plante lors de la sélection du personnage.')
    cy.get('select').eq(3).select('public')
    cy.get('input[type="checkbox"]').check()
    cy.contains('Envoyer bogue').click()
    cy.contains('Liste').click()
    cy.get('.bug-card', { timeout: 5000 }).first().click()
    cy.contains('Type :').should('exist')
    cy.contains('Statut :').should('exist')
    cy.get('h1').should('not.be.empty')
  })
})
