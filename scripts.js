const nome = document.getElementById("nome")
const email = document.getElementById("email")
const cep = document.getElementById("cep")
const logradouro = document.getElementById("logradouro")
const bairro = document.getElementById("bairro")
const cidade = document.getElementById("cidade")
const estado = document.getElementById("estado")
const numero = document.getElementById("numero")
const botao = document.getElementById("enviar")
const mensagem = document.getElementById("mensagem")

cep.addEventListener("blur", () => {
    const cepInformado = cep.value

    if (cepInformado.length !== 8) {
        return
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {
            if (!dados.erro) {
                logradouro.value = dados.logradouro
                bairro.value = dados.bairro
                cidade.value = dados.localidade
                estado.value = dados.uf

                salvarDados()
            } else {
                alert("CEP não encontrado")
            }
        })
        .catch(() => alert("Erro ao buscar o CEP"))
})

function salvarDados() {
    localStorage.setItem("nome", nome.value)
    localStorage.setItem("email", email.value)
    localStorage.setItem("cep", cep.value)
    localStorage.setItem("logradouro", logradouro.value)
    localStorage.setItem("bairro", bairro.value)
    localStorage.setItem("cidade", cidade.value)
    localStorage.setItem("estado", estado.value)
    localStorage.setItem("numero", numero.value)
}

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("blur", salvarDados)
})

window.addEventListener("load", () => {
    nome.value = localStorage.getItem("nome") || ""
    email.value = localStorage.getItem("email") || ""
    cep.value = localStorage.getItem("cep") || ""
    logradouro.value = localStorage.getItem("logradouro") || ""
    bairro.value = localStorage.getItem("bairro") || ""
    cidade.value = localStorage.getItem("cidade") || ""
    estado.value = localStorage.getItem("estado") || ""
    numero.value = localStorage.getItem("numero") || ""
})

botao.addEventListener("click", (evento) => {
    evento.preventDefault()

    if (
        nome.value === "" ||
        email.value === "" ||
        cep.value === "" ||
        numero.value === ""
    ) {
        mensagem.innerText = "Preencha todos os campos obrigatórios"
        mensagem.style.color = "red"
    } else {
        mensagem.innerText = "Cadastro salvo com sucesso!"
        mensagem.style.color = "green"
    }
})
