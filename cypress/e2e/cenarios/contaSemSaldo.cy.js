import telaDeCadastro from '../../support/commands.js'
import verificandoContaSemSaldo from '../../support/commands.js'
import validandoNomeUsuario from '../../support/commands.js'
import locators from '../../support/locators.js';

describe('Validando a funcionalidade de usuário sem o saldo bancário', () => {
    
    beforeEach(() => {
        cy.telaDeCadastro()
    });

    it('Realizando o cadastro sem saldo', () => {
        const name = 'admin Test'
        const email = 'faustino29@hotmail.com'
        const password = 'teste123'


        cy.get(locators.cadastro.modalCadastro, { timeout: 10000 })
            .should('be.visible')

        cy.get(locators.cadastro.inputEmail)
            .last()
            .type('faustino29@hotmail.com', { force: true })

        cy.get(locators.cadastro.inputName)
            .type(name, { force: true })

        cy.get(locators.cadastro.inputPassword)
            .last()
            .type('teste123', { force: true }, { log: false })

        cy.get(locators.cadastro.inputPasswordConfirmation)
            .type('teste123', { force: true }, { log: false })

        cy.get(locators.cadastro.btnCadastrar)
            .click({ force: true })

        cy.get(locators.cadastro.modalContaCriada)
            .should('be.visible')

        cy.get(locators.cadastro.btnFecharModal)
            .click()

        // Login
        cy.get(locators.login.inputEmail)
            .first()
            .type(email)

        cy.get(locators.login.inputPassword)
            .first()
            .type(password)
        
        cy.get(locators.login.btnAcessar)
            .click()
    
        // Validando a página Home
        cy.url()
            .should('include', '/home')

        cy.verificandoContaSemSaldo()

        cy.validandoNomeUsuario()
    })
});