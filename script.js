/* ========================================
   EXPLORE PARANÁ
   JAVASCRIPT
======================================== */

/* CURIOSIDADES */

const curiosidades = [
    "O Paraná é o único estado brasileiro que abriga dois Patrimônios Naturais da Humanidade reconhecidos pela UNESCO! São eles o Parque Nacional do Iguaçu, onde estão as famosas Cataratas do Iguaçu, e as Reservas da Mata Atlântica da Costa do Descobrimento? Na verdade, o segundo conjunto é formado pelas Reservas da Mata Atlântica do Sudeste, que abrangem áreas do litoral paranaense e de São Paulo. Uma riqueza natural que torna o estado ainda mais especial!",
    "O Paraná abriga a maior usina hidrelétrica em operação do mundo em geração acumulada de energia: a Usina de Itaipu, localizada em Foz do Iguaçu, na fronteira com o Paraguai.",
    "O Paraná abriga a maior reserva de araucárias do Brasil, uma árvore que se tornou um dos símbolos mais marcantes da paisagem e da identidade cultural do estado.",
    "O Paraná possui um dos maiores portos do Brasil, o Porto de Paranaguá, que desempenha um papel fundamental no comércio e na exportação de produtos brasileiros",
    "O litoral do Paraná abriga a Ilha do Superagui, uma importante área de preservação ambiental que protege ecossistemas costeiros e diversas espécies da fauna e da flora.",
    "O Parque Nacional do Iguaçu abriga uma das maiores áreas remanescentes de Mata Atlântica do interior do Brasil, contribuindo para a preservação de inúmeras espécies de animais e plantas.",
    "O Paraná é um dos principais produtores de pinhão do Brasil, semente da araucária muito presente na culinária e nas festas tradicionais do estado.",
    "O Paraná é banhado pelo Oceano Atlântico e possui um litoral com cerca de 100 quilômetros de extensão, onde estão municípios históricos como Paranaguá, Antonina e Morretes.",
    "O Parque Estadual de Vila Velha, em Ponta Grossa, abriga formações rochosas de arenito que foram esculpidas pela ação da natureza ao longo de milhões de anos.",
    "O Paraná abriga a Gruta das Encantadas, na Ilha do Mel, uma formação rochosa cercada por lendas e histórias populares do litoral paranaense.",
    "O Paraná possui o Parque Nacional de Saint-Hilaire/Lange, uma importante área de preservação da Mata Atlântica localizada no litoral do estado.",
    "A cidade de Prudentópolis é conhecida como a “Ucrânia brasileira” devido à forte presença da cultura e das tradições ucranianas em sua história e identidade local."
];

/* ELEMENTOS */

const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

const botoesCategorias = document.querySelectorAll(".category-button");
const categoryDetails = document.getElementById("category-details");
const detalhes = document.querySelectorAll(".category-detail");
const backButton = document.getElementById("back-to-categories");

/* CURIOSIDADE ALEATÓRIA */

let curiosidadeAnterior = -1;

function mostrarCuriosidade() {
    if (!factText || curiosidades.length === 0) return;

    let indice;

    do {
        indice = Math.floor(Math.random() * curiosidades.length);
    } while (indice === curiosidadeAnterior && curiosidades.length > 1);

    curiosidadeAnterior = indice;

    factText.style.opacity = "0";

    setTimeout(() => {
        factText.textContent = curiosidades[indice];
        factText.style.opacity = "1";
    }, 150);
}

if (factButton && factText) {
    factButton.addEventListener("click", mostrarCuriosidade);
    factText.style.transition = "opacity 0.3s ease";
}

/* ABRIR CATEGORIA */

function abrirCategoria(categoria) {
    if (!categoryDetails) return;

    detalhes.forEach(detalhe => {
        detalhe.classList.remove("active");
    });

    const detalheSelecionado = document.querySelector(
        `.category-detail[data-detail="${categoria}"]`
    );

    if (!detalheSelecionado) return;

    detalheSelecionado.classList.add("active");
    categoryDetails.classList.add("active");

    setTimeout(() => {
        categoryDetails.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 50);
}

/* BOTÕES DAS CATEGORIAS */

botoesCategorias.forEach(botao => {
    botao.addEventListener("click", () => {
        abrirCategoria(botao.dataset.category);
    });
});

/* VOLTAR PARA CATEGORIAS */

if (backButton) {
    backButton.addEventListener("click", () => {
        if (categoryDetails) {
            categoryDetails.classList.remove("active");
        }

        const exploreSection = document.getElementById("explore");

        if (exploreSection) {
            exploreSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

/* ========================================
   GALERIAS
   LÊ OS DADOS DIRETAMENTE DO HTML
======================================== */

document.querySelectorAll(".category-detail").forEach(categoria => {

    const galeria = categoria.querySelector(".gallery");

    if (!galeria) return;

    let dados;

    try {
        dados = JSON.parse(galeria.dataset.images || "[]");

    } catch (erro) {
        console.error(
            `Erro no data-images da categoria "${categoria.dataset.detail}". Confira a sintaxe JSON no HTML.`,
            erro
        );

        return;
    }

    if (!Array.isArray(dados) || dados.length === 0) {
        console.warn(
            `A galeria "${categoria.dataset.detail}" não tem imagens válidas.`
        );

        return;
    }

    const imagem = galeria.querySelector(".gallery-image");

    const titulo =
        galeria.querySelector(".gallery-title") ||
        galeria.querySelector(".gallery-info h4");

    const texto =
        galeria.querySelector(".gallery-description") ||
        galeria.querySelector(".gallery-info p");

    const contador = galeria.querySelector(".gallery-counter");

    const anterior = galeria.querySelector(".gallery-prev");

    const proximo = galeria.querySelector(".gallery-next");

    const pontosContainer = galeria.querySelector(".gallery-dots");

    if (
        !imagem ||
        !titulo ||
        !texto ||
        !contador ||
        !anterior ||
        !proximo ||
        !pontosContainer
    ) {
        console.warn(
            `Há elementos faltando na estrutura da galeria "${categoria.dataset.detail}".`
        );

        return;
    }

    let indiceAtual = 0;

    /* CRIAR BOLINHAS AUTOMATICAMENTE */

    pontosContainer.innerHTML = "";

    dados.forEach((item, indice) => {

        const ponto = document.createElement("button");

        ponto.type = "button";
        ponto.className = "gallery-dot";

        ponto.setAttribute(
            "aria-label",
            `Ir para a imagem ${indice + 1}`
        );

        ponto.addEventListener("click", () => {

            indiceAtual = indice;

            atualizarGaleria();

        });

        pontosContainer.appendChild(ponto);

    });

    const pontos = pontosContainer.querySelectorAll(".gallery-dot");

    /* ATUALIZAR GALERIA */

    function atualizarGaleria() {

        const item = dados[indiceAtual];

        imagem.style.opacity = "0";

        setTimeout(() => {

            imagem.src = item.src;

            imagem.alt =
                item.alt ||
                item.title ||
                "Imagem do Paraná";

            titulo.textContent = item.title || "";

            texto.textContent = item.description || "";

            contador.textContent =
                `${indiceAtual + 1} / ${dados.length}`;

            pontos.forEach((ponto, indice) => {

                const ativo = indice === indiceAtual;

                ponto.classList.toggle("active", ativo);

                ponto.setAttribute(
                    "aria-current",
                    ativo ? "true" : "false"
                );

            });

            imagem.style.opacity = "1";

        }, 150);

    }

    /* PRÓXIMA IMAGEM */

    proximo.addEventListener("click", () => {

        indiceAtual = (indiceAtual + 1) % dados.length;

        atualizarGaleria();

    });

    /* IMAGEM ANTERIOR */

    anterior.addEventListener("click", () => {

        indiceAtual =
            (indiceAtual - 1 + dados.length) % dados.length;

        atualizarGaleria();

    });

    /* MOSTRAR PRIMEIRA IMAGEM */

    atualizarGaleria();

});

/* ========================================
   MENU
======================================== */

const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach(link => {

    link.addEventListener("click", event => {

        const destino = link.getAttribute("href");

        if (!destino || !destino.startsWith("#")) return;

        const elemento = document.querySelector(destino);

        if (!elemento) return;

        event.preventDefault();

        if (categoryDetails) {
            categoryDetails.classList.remove("active");
        }

        elemento.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

/* ========================================
   ANO DO RODAPÉ
======================================== */

const footerCopy = document.querySelector(".footer-copy");

if (footerCopy) {

    footerCopy.textContent =
        `© ${new Date().getFullYear()} Explore Paraná`;

}
