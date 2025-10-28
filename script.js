const apiUrl = "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json";

let todosHerois = []; // Armazena todos os heróis
const container = document.getElementById("heroes-container");
const searchInput = document.getElementById("search-input");

// Função principal para carregar os heróis
async function carregarHerois() {
  try {
    const resposta = await fetch(apiUrl);
    todosHerois = await resposta.json();
    exibirHerois(todosHerois);
  } catch (erro) {
    console.error("Erro ao carregar heróis:", erro);
    container.innerHTML = "<p>Erro ao carregar dados. Tente novamente mais tarde.</p>";
  }
}

// Função para exibir uma lista de heróis
function exibirHerois(lista) {
  container.innerHTML = ""; // limpa antes de exibir

  lista.forEach(hero => {
    const card = document.createElement("div");
    card.classList.add("hero-card");

    card.innerHTML = `
      <img src="${hero.images.sm}" alt="${hero.name}">
      <div class="hero-name">${hero.name}</div>
    `;

    container.appendChild(card);
  });

  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhum herói encontrado 😢</p>";
  }
}

// Função para filtrar heróis pelo nome
searchInput.addEventListener("input", () => {
  const termo = searchInput.value.toLowerCase();
  const filtrados = todosHerois.filter(hero =>
    hero.name.toLowerCase().includes(termo)
  );
  exibirHerois(filtrados);
});

// Chama a função quando a página carregar
carregarHerois();
