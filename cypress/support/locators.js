let locators = {

    login : {
        inputEmail: '[name="email"]',
        inputPassword: '[name="password"]',
        btnAcessar: '[class="style__ContainerButton-sc-1wsixal-0 otUnI button__child"]'
    },

    cadastro : {
        modalCadastro: '[class="card__register"]',
        inputEmail: '[name="email"]',
        inputName: '[name="name"]',
        inputPassword: '[name="password"]',
        inputPasswordConfirmation: '[name="passwordConfirmation"]',
        btnCadastrar: '[class="style__ContainerButton-sc-1wsixal-0 CMabB button__child"]',
        modalContaCriada: '[class="styles__ContainerContent-sc-8zteav-1 cSdWPv"]',
        btnFecharModal: '#btnCloseModal',
        addSaldo: '#toggleAddBalance',
        verificarBtnSaldo: '[class="styles__Container-sc-1pngcbh-0 hsmFIT"]',
    },

    home: {
        saldo: '#textBalance > span',

    }

}

export default locators;