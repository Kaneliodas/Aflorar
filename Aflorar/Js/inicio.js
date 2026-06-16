    const diasContainer = document.getElementById("dias");

// Criar semana
function gerarSemana() {
  diasContainer.innerHTML = "";

  const hoje = new Date();

  for (let i = 0; i < 7; i++) {
    let dia = new Date();
    dia.setDate(hoje.getDate() - 6 + i);

    let data = dia.toLocaleDateString("pt-BR", {
      day: '2-digit',
      month: '2-digit'
    });

    let emojiSalvo = localStorage.getItem(data) || "🙂";

    diasContainer.innerHTML += `
      <div class="dia">
        <div>${data}</div>
        <div class="emoji">${emojiSalvo}</div>
      </div>
    `;
  }
}
const overlay = document.getElementById("overlay");

function abrirModal() {
  overlay.classList.remove("hidden");
}

function fecharModal() {
  overlay.classList.add("hidden");
}

function voltar() {
  fecharModal();
}

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    fecharModal();
  }
});

// Selecionar emoção
function selecionar(emoji) {
  const hoje = new Date().toLocaleDateString("pt-BR", {
    day: '2-digit',
    month: '2-digit'
  });

  localStorage.setItem(hoje, emoji);

  voltar();
  gerarSemana();
}

// Inicializar
gerarSemana();

const links = document.querySelectorAll(".menu a");

links.forEach(link => {
  link.addEventListener("click", () => {
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

function toggleAjuda() {
  const painel = document.getElementById("painel-ajuda");
  painel.classList.toggle("hidden");
}