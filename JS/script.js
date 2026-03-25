// ================= HEADER SOMBRA =================
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "none";
    }
});

// ================= ANIMAÇÃO DOS CARDS =================
const cards = document.querySelectorAll(".card");

function mostrarCards() {
    const alturaTela = window.innerHeight;

    cards.forEach(card => {
        const posicao = card.getBoundingClientRect().top;

        if (posicao < alturaTela - 100) {
            card.classList.add("ativo");
        }
    });
}

window.addEventListener("scroll", mostrarCards);
mostrarCards();

// ================= WHATSAPP =================
const botoes = document.querySelectorAll(".btn-whatsapp");

botoes.forEach(btn => {
    btn.addEventListener("click", function () {

        const mensagem = "Olá Maila! Vim pelo seu site.";
        const numero = "5571985130412"; // seu número corrigido

        const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
        btn.setAttribute("href", url);
    });
});