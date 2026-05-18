describe("Tests d'acceptation – Rôle Testeur (QA)", () => {
  beforeEach(() => {
    cy.clearLocalStorage()
 
    cy.visit('http://localhost:5173/login')
    cy.get('input[name=email-input]', { timeout: 8000 }).should('exist')
    cy.get('input[name=email-input]').type('test@test.com')
    cy.get('input[name=password-input]').type('test')
    cy.get('button[type=submit]').click()
    cy.contains(/déconnecter/i, { timeout: 8000 }).should('exist')
  })

   function createBug(opts: {
    title: string
    type: string
    platform: string
    priority: string
    description: string
    visibility: string
    blocking?: boolean
  }) {
    cy.contains('Ajouter bogue').click()
    cy.get('input').eq(0).type(opts.title)
    cy.get('select').eq(0).select(opts.type)
    cy.get('select').eq(1).select(opts.platform)
    cy.get('select').eq(2).select(opts.priority)
    cy.get('textarea').type(opts.description)
    cy.get('select').eq(3).select(opts.visibility)
    if (opts.blocking) {
      cy.get('input[type="checkbox"]').check()
    }
    cy.contains('Envoyer bogue').click()
    cy.contains('Bogue publié').should('exist')
  }

  it('Créer un nouveau bogue', () => {
    createBug({
      title: 'Erreur visuelle critique',
      type: 'Visuel',
      platform: 'PC',
      priority: 'haut',
      description: "Problème majeur sur l'affichage du menu.",
      visibility: 'private'
    })
  })

  it("Modifier la priorité d'un bogue", () => {
    createBug({
      title: 'Bloquant total - crash',
      type: 'Gameplay',
      platform: 'Xbox',
      priority: 'haut',
      description: 'Le jeu plante lors de la sélection du personnage.',
      visibility: 'public',
      blocking: true
    })
    cy.contains('Liste').click()
    cy.get('.bug-card', { timeout: 5000 }).first().click()
    cy.get('select#priority').select('moyen')
    cy.contains('Mettre à jour').click()
    cy.contains('Priorité mise à jour.').should('exist')
  })

  it('Fermer un bogue', () => {
    createBug({
      title: 'Bloquant total - crash',
      type: 'Gameplay',
      platform: 'Xbox',
      priority: 'haut',
      description: 'Le jeu plante lors de la sélection du personnage.',
      visibility: 'public'
    })
    cy.contains('Liste').click()
    cy.get('.bug-card', { timeout: 5000 }).first().click()
    cy.contains('Fermer le bogue').click()
    cy.contains('Le bogue a été fermé.').should('exist')
  })

  it('Marquer un bogue comme bloquant à la création', () => {
    
    createBug({
      title: 'Bloquant total - crash',
      type: 'Gameplay',
      platform: 'Xbox',
      priority: 'haut',
      description: 'Le jeu plante lors de la sélection du personnage.',
      visibility: 'public',
      blocking: true
    })
  })

  it("Accéder à la vue détaillée d'un bogue", () => {
    createBug({
      title: 'Bloquant total - crash',
      type: 'Gameplay',
      platform: 'Xbox',
      priority: 'haut',
      description: 'Le jeu plante lors de la sélection du personnage.',
      visibility: 'public',
      blocking: true
    })
    cy.contains('Liste').click()
    cy.get('.bug-card', { timeout: 5000 }).first().click()
    cy.contains('Type :').should('exist')
    cy.contains('Statut :').should('exist')
    cy.get('h1').should('not.be.empty')
  })
})
