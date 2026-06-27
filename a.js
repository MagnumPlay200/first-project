const nome = document.getElementById("nome");
const descricao = document.getElementById("descricao");
const link = document.getElementById("link");
const input_com_images = document.getElementById("input_com_imagens");
const div_lista_de_jogos = document.getElementById("div_lista_de_jogos")
const jogos = []

let estilo = document.querySelector(".estilo");

function cadastrarJogo() {

    const urlImagem = URL.createObjectURL(input_com_imagens.files[0])
    const novoJogo = Jogo(nome.value,
    descrição.value, link.value, urlImagem);
for (let posicao_array = 0; posicao_array < jogos.length; posicao_array++) {
    //Cria um elemento div
    const div = document.createElement("div");
    div.innerHTML = `
     <h3>${jogos[posicao_array].nome}</h3>
     <p>${jogos[posicao_array].descricao}</p>    
     <a href = "${jogos[posicao_array].link}">link do jogo</a>
     img width = "100px" src = "${jogos[posicao_array.imagem]}
     `;

    lista_de_jogos.appendChild(div);
}
    
}

if (VerificarCampos(NovoJogo)) {
        jogo.push(NovoJogo);
        listaSemFiltro();
    } else {
        alert("Preencha todos os campos obrigatórios")
    }


const Jogo = (nome, descricao, link, imagem) => ({
    nome,
    descricao,
    link,
    imagem,
});

let jogos = []
let lista_de_estilos = ["fps", "terror", "sandbox", "survival", "coop", "clicker", ]

texto_pesquisa.addEventListener("input"
, function () {
ListaComFiltro();
});

//Remover elemento
function RemoverElemento(indice) {
    jogos.splice(indice, 1);
    lista_de_jogos.innerHTML = "";
    ListaSemFiltro();
}
//Preencher estilos
function PreencherEstilos() {
    for (let i = 0; i < lista_de_estilos.length; i++) {
        const div = document.createElement("div");
        div.innerHTML = `
      <option class = "option"> ${lista_de_estilos[i]} </option> 
      `;
        estilo.appendChild(div);
    }


limpar_filtro.addEventListener("click"
, function () {
ListaSemFiltro();
});

function ListaSemFiltro() {
lista
_
de
_jogos.innerHTML = "";
for (let i = 0; i < jogos.length; i++) {
const div = document.createElement("div");
div.classList.add("card
_jogo");
div.innerHTML =
`
<video src="${jogos[i].video}" controls autoplay></video>
<h2>${jogos[i].nome}</h2>
<div>
<p>${jogos[i].estilo}</p>
<p>${jogos[i].descricao}</p>
<a href="${jogos[i].link}" target="
_
blank">Acessar Jogo</a>
<button onclick="RemoverElemento(${i})"> Remover elemento </button>
`
;
lista
_
de
_jogos.appendChild(div);
}
}

