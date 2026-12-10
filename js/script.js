
// Atualiza automaticamente o ano do rodapé

const ano = document.getElementById("ano");

ano.textContent = new Date().getFullYear();


// Configuração do WhatsApp

const numeroWhatsApp = "5584994511294";

const mensagem = "Olá! Conheci a Venda Inteligente e gostaria de conhecer as soluções digitais.";

const linkWhatsApp =
    `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

const botaoWhatsApp = document.getElementById("botao-whatsapp");

botaoWhatsApp.href = linkWhatsApp;
botaoWhatsApp.target = "_blank";
botaoWhatsApp.rel = "noopener noreferrer";
