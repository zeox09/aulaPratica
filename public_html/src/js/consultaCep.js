/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
const eNumero = (numero) => /^[0-9]+$/.test(numero);
const cepValido = (cep) => cep.length == 8 && eNumero(cep);

const limparFormulario = () => {
    document.getElementById("rua").value ="";
    document.getElementById("bairro").value ="";
    document.getElementById("complemento").value ="";
    document.getElementById("cidade").value ="";
    document.getElementById("estado").value ="";
    document.getElementById("numero").value ="";
};

const preencherFormulario = (endereco) => {
    document.getElementById("rua").value = endereco.logradouro;
    document.getElementById("bairro").value = endereco.bairro;
    document.getElementById("complemento").value = endereco.complemento;
    document.getElementById("cidade").value = endereco.localidade;
    document.getElementById("estado").value = endereco.uf;
};

const pesquisarCep = async () => {
    const cep = document.getElementById("cep").value.replace("-", "");
    limparFormulario();
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    if (cepValido(cep)) {
        const dados = await fetch(url);
        const endereco = await dados.json();
        if (endereco.hasOwnProperty("erro")) {
            document.getElementById("complemento").value = "Cep não encontrado!";
        } else {
            preencherFormulario(endereco);
        }
    } else {
        document.getElementById("complemento").value = "Cep incorreto!";
    }
};

document.getElementById("cep").addEventListener("focusout", pesquisarCep);

