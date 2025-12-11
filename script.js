// Mostrar/Ocultar boas-vindas
const button = document.getElementById("toggleMessage");
const welcomeText = document.getElementById("welcomeText");

button.addEventListener("click", () => {
    if (welcomeText.style.display === "none") {
        welcomeText.style.display = "block";
        button.textContent = "Ocultar Boas-Vindas";
    } else {
        welcomeText.style.display = "none";
        button.textContent = "Mostrar Boas-Vindas";
    }
});

// Animação ao rolar a página
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            card.classList.add("slide-up");
        }
    });
});

// Formulário de contato
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;

    document.getElementById("resultado").innerText =
        `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;

    this.reset();
});