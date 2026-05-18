describe('Récits utilisateur', () => {
  const user = {
    email: 'test@test.com',
    password: 'test',
    name: 'Emmett Brown'
  }

  beforeEach(() => {
    cy.clearLocalStorage()
     cy.request({
      method: 'POST',
      url: 'http://127.0.0.1:3000/register',
      body: user,
      failOnStatusCode: false
    })
  })

  it("je peux accéder à la page d'accueil", () => {
    cy.visit('http://localhost:5173/')
    cy.contains('h1', /accueil/i)
  })

  it('je peux accéder à la page à propos', () => {
    cy.visit('http://localhost:5173/about')
    cy.contains('h1', /à propos/i)
  })

  it('je peux me connecter', () => {
    cy.visit('http://localhost:5173/login')
    cy.get('input[name=email-input]').type(user.email)
    cy.get('input[name=password-input]').type(user.password)
    cy.get('button[type=submit]').click()
    cy.contains(/déconnecter/i)
  })

  it('je peux me déconnecter', () => {
    cy.visit('http://localhost:5173/login')
    cy.get('input[name=email-input]').type(user.email)
    cy.get('input[name=password-input]').type(user.password)
    cy.get('button[type=submit]').click()
    cy.contains(/déconnecter/i).click()
    cy.contains(/connexion/i)
  })

  it('je peux voir mon profil', () => {
        cy.intercept('GET', 'http://127.0.0.1:3000/users/*').as('getUser')

        cy.visit('http://localhost:5173/login')
        cy.get('input[name=email-input]').type(user.email)
        cy.get('input[name=password-input]').type(user.password)
        cy.get('button[type=submit]').click()
        cy.contains('Profile').click()

        cy.contains('Changer mon mot de passe')
})
})