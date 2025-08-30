# Projeto de Testes Automatizados Cypress - BugBank

Este repositório contém os testes automatizados end-to-end para a aplicação BugBank, utilizando Cypress.

## Estrutura do Projeto

cypress/  
├── downloads/      
├── e2e/  
│ └── cenarios/  
│ ├── contaComSaldo.cy.js  
│ └── contaSemSaldo.cy.js  
├── fixtures/  
├── support/  
│ ├── commands.js  
│ ├── e2e.js  
│ └── locators.js  
├── cypress.config.js  
├── package.json  



- **cypress.config.js**: Configurações do Cypress
- **package.json**: Gerenciamento de dependências

## Como executar os testes

1. Instale as dependências:  

` $ npm init -y `

2. Instale o Cypress (última versão)  

`
$ npm install cypress 
`  

3. Rode o Cypress

`
npx cypress open
`

6. Escolha o teste que deseja rodar em `cypress/e2e/cenarios/`.

## Convenções

- Locators CSS estão centralizados em `support/locators.js`.
- Comandos customizados devem ser adicionados em `support/commands.js`.

## Recomendações

- Testes de contaComSaldo e contaSemSaldo podem ser expandidos conforme novas regras do negócio.



