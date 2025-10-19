document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  if (path.includes("detalhe.html")) {
    carregarDetalhesRepublica();
  } else {
    carregarIndex();
  }
});


function carregarIndex() {
  const listaContainer = document.getElementById("listaRepublicas");
  const carouselInner = document.getElementById("carouselInner");

  if (!listaContainer || !carouselInner) return;

  republicas.slice(0, 5).forEach((rep, index) => {
    const item = document.createElement("div");
    item.className = `carousel-item ${index === 0 ? "active" : ""}`;
    item.innerHTML = `
      <img src="${rep.fotos[0]}" class="d-block w-100" alt="${rep.nome}">
      <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
        <h5>${rep.nome}</h5>
        <p>${rep.cidade}</p>
      </div>
    `;
    carouselInner.appendChild(item);
  });

  // ---------------------
  // Preencher lista de cards
  // ---------------------
  republicas.forEach(rep => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${rep.fotos[0]}" class="card-img-top" alt="${rep.nome}">
        <div class="card-body">
          <h5 class="card-title">${rep.nome}</h5>
          <p class="card-text text-muted mb-1"><strong>Cidade:</strong> ${rep.cidade}</p>
          <p class="card-text"><strong>Vagas:</strong> ${rep.vagas}</p>
          <p class="card-text">${rep.descricao.substring(0, 80)}...</p>
        </div>
        <div class="card-footer text-center">
          <a href="detalhe.html?id=${rep.id}" class="btn btn-primary">Ver detalhes</a>
        </div>
      </div>
    `;
    listaContainer.appendChild(col);
  });
}

// ================================
// Página detalhe.html
// ================================
function carregarDetalhesRepublica() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const container = document.getElementById("detalhesRepublica");

  if (!id || !container) {
    container.innerHTML = "<p class='text-center text-danger'>República não encontrada.</p>";
    return;
  }

  const rep = republicas.find(r => r.id === id);
  if (!rep) {
    container.innerHTML = "<p class='text-center text-danger'>República não encontrada.</p>";
    return;
  }

  // Montar galeria de fotos
  let galeriaHTML = "";
  rep.fotos.forEach((foto, index) => {
    galeriaHTML += `
      <div class="col-md-4 mb-3">
        <img src="${foto}" alt="Foto ${index + 1} de ${rep.nome}" class="img-fluid rounded shadow-sm">
      </div>
    `;
  });

  // Inserir conteúdo
  container.innerHTML = `
    <div class="card shadow-lg">
      <div class="row g-0">
        <div class="col-md-5">
          <img src="${rep.fotos[0]}" class="img-fluid rounded-start h-100 object-fit-cover" alt="${rep.nome}">
        </div>
        <div class="col-md-7">
          <div class="card-body">
            <h2 class="card-title mb-3">${rep.nome}</h2>
            <p class="text-muted mb-2"><strong>Cidade:</strong> ${rep.cidade}</p>
            <p class="mb-2"><strong>Descrição:</strong> ${rep.descricao}</p>
            <p class="mb-1"><strong>Vagas disponíveis:</strong> ${rep.vagas}</p>
            <p class="mb-1"><strong>Valor mensal:</strong> R$ ${rep.valor_mensal.toFixed(2)}</p>
            <p class="mb-1"><strong>Contato:</strong> ${rep.contato}</p>
            <p class="mt-3"><strong>Comodidades:</strong></p>
            <ul>
              ${rep.comodidades.map(c => `<li>${c}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    </div>

    <h3 class="mt-5 mb-3 text-center">Galeria de Fotos</h3>
    <div class="row">
      ${galeriaHTML}
    </div>

    <div class="text-center mt-4">
      <a href="index.html" class="btn btn-secondary">Voltar para a lista</a>
    </div>
  `;
}
