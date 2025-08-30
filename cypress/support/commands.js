import locators from '../support/locators.js';

Cypress.Commands.add('telaDeCadastro', () => {
   
    cy.viewport(1920, 1080)
    cy.visit('/');
    cy.get('[class="style__ContainerButton-sc-1wsixal-0 ihdmxA button__child"]')
    .click()

}),

Cypress.Commands.add('verificandoContaSemSaldo', () => {
    cy.get(locators.home.saldo, { timeout: 10000 })
        .should('be.visible')
        .invoke('text')
        .then((text) => {
            // Remove espaços não separáveis e espaços comuns
            const saldoNormalizado = text.replace(/\s/g, '').replace('\u00A0', '')
            expect(saldoNormalizado).to.include('R$0,00')
        })
}),

Cypress.Commands.add('verificandoContaComSaldo', () => {

    cy.get('#textBalance > span', { timeout: 10000 })
        .should('be.visible')
        .invoke('text')
        .then((text) => {
            // Remove espaços não separáveis e espaços comuns
            const saldoNormalizado = text.replace(/\s/g, '').replace('\u00A0', '')
            expect(saldoNormalizado).to.include('R$1.000,00')
        })

}),

Cypress.Commands.add('validandoNomeUsuario', () => {
    const name = 'admin Test'

    cy.get('#textName')
        .first()
        .should('be.visible')
        .invoke('text')
        .then((texto) => {
            expect(texto).to.contain(name)
        })
})




