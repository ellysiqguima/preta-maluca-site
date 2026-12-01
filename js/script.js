
/* =========================================
   PRETA MALUCA - BOLOS & ENCANTOS
   JavaScript principal
========================================= */


/* =========================================
   1. MENU DE NAVEGAÇÃO MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Fechar menu ao clicar num link

    const navigationLinks = navigation.querySelectorAll(".nav-link");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    // Fechar menu ao clicar fora dele

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navigation.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


/* =========================================
   2. NAVEGAÇÃO SUAVE
========================================= */

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   3. ANIMAÇÕES AO FAZER SCROLL
========================================= */

const animatedElements = document.querySelectorAll(
    ".section-heading, .category-card, .product-card, .menu-list-item, .contact-card, .about-content"
);


// Preparar elementos para animação

animatedElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(25px)";

    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";

});


const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


animatedElements.forEach(element => {

    observer.observe(element);

});


/* =========================================
   4. EFEITO NO CABEÇALHO AO FAZER SCROLL
========================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("header-scrolled");

    } else {

        header.classList.remove("header-scrolled");

    }

});


/* =========================================
   5. BOTÕES DE ENCOMENDA WHATSAPP
========================================= */

// Os botões de encomenda já possuem os seus
// links individuais para o WhatsApp no HTML.
// Não é necessário adicionar eventos aqui.


/* =========================================
   6. ANO AUTOMÁTICO NO RODAPÉ
========================================= */

const footerCopyright = document.querySelector(".footer-bottom p");

if (footerCopyright) {

    const currentYear = new Date().getFullYear();

    footerCopyright.textContent =
        `© ${currentYear} PRETA MALUCA - Bolos & Encantos. Todos os direitos reservados. by Grazielly Guimarães`;

}


/* =========================================
   7. EFEITO DE ENTRADA DO BANNER
========================================= */

const heroText = document.querySelector(".hero-text");
const heroImage = document.querySelector(".hero-image");

window.addEventListener("load", () => {

    if (heroText) {

        heroText.style.opacity = "1";

        heroText.style.transform = "translateX(0)";

    }

    if (heroImage) {

        heroImage.style.opacity = "1";

        heroImage.style.transform = "translateX(0)";

    }

});


/* =========================================
   8. ANO E DATA DE ATUALIZAÇÃO
========================================= */

console.log("PRETA MALUCA - Website carregado com sucesso! 💛");
