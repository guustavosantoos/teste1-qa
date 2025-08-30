import telaDeCadastro from '../../support/commands.js'
import validandoNomeUsuario from '../../support/commands.js'
import verificandoContaComSaldo from '../../support/commands.js'

import locators from '../../support/locators.js';

describe('Validando a funcionalidade de cadastrar usuário com saldo bancário', () => {
    
    beforeEach(() => {
        cy.telaDeCadastro()
    });

    it('Realizando o cadastro sem saldo', () => {
        const nome = 'admin Test'
        const email = 'faustino29@hotmail.com'
        const password = 'teste123'

        cy.get(locators.cadastro.inputEmail)
            .last()
            .type(email, { force: true })

        cy.get(locators.cadastro.inputName)
            .type(nome, { force: true })

        cy.get(locators.cadastro.inputPassword)
            .last()
            .type(password, { force: true }, { log: false })

        cy.get(locators.cadastro.inputPasswordConfirmation)
            .type(password, { force: true }, { log: false })

        cy.get(locators.cadastro.addSaldo)
            .click({ force: true })

        cy.get(locators.cadastro.verificarBtnSaldo)
            .should('exist', { force: true })

        cy.get(locators.cadastro.btnCadastrar)
            .click({ force: true })

        cy.get(locators.cadastro.modalContaCriada)
            .should('be.visible')

        cy.get(locators.cadastro.btnFecharModal)
            .click()

        // Cadastro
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

        cy.verificandoContaComSaldo()

        cy.validandoNomeUsuario()
    })
});