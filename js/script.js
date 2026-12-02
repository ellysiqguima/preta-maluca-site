
/* =========================================
   PRETA MALUCA - BOLOS & ENCANTOS
   JavaScript principal
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const WHATSAPP = "351935967955";

    /* =====================================
       1. MENU MOBILE
    ====================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navigation.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });

        document.addEventListener("click", event => {
            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }
        });
    }


    /* =====================================
       2. SCROLL SUAVE
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    /* =====================================
       3. ANIMAÇÕES AO FAZER SCROLL
    ====================================== */

    const animatedElements = document.querySelectorAll(
        ".section-heading, .category-card, .product-card, .menu-list-item, .contact-card, .about-content, .catalogue-card"
    );

    if ("IntersectionObserver" in window) {

        animatedElements.forEach(element => {
            element.classList.add("will-animate");
        });

        const observer = new IntersectionObserver((entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        animatedElements.forEach(element => observer.observe(element));
    }


    /* =====================================
       4. CABEÇALHO AO FAZER SCROLL
    ====================================== */

    const header = document.querySelector(".header");

    function updateHeader() {

        if (header) {
            header.classList.toggle("header-scrolled", window.scrollY > 50);
        }
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* =====================================
       5. ANO AUTOMÁTICO NO RODAPÉ
    ====================================== */

    const footerCopyright = document.querySelector(".footer-bottom p");

    if (footerCopyright) {

        footerCopyright.textContent =
            `© ${new Date().getFullYear()} PRETA MALUCA - Bolos & Encantos. Todos os direitos reservados.`;
    }


    /* =====================================
       6. ENTRADA DO BANNER PRINCIPAL
    ====================================== */

    window.addEventListener("load", () => {

        const heroText = document.querySelector(".hero-text");
        const heroImage = document.querySelector(".hero-image");

        if (heroText) {
            heroText.style.opacity = "1";
            heroText.style.transform = "translateX(0)";
        }

        if (heroImage) {
            heroImage.style.opacity = "1";
            heroImage.style.transform = "translateX(0)";
        }

    });


    /* =====================================
       7. CONFIGURADOR DE AÇAÍ
    ====================================== */

    const acaiSize = document.getElementById("acai-size");

    const acaiChecks = [
        ...document.querySelectorAll('input[name="acai-extra"]')
    ];

    const acaiCount = document.getElementById("acai-count");
    const acaiExtraCost = document.getElementById("acai-extra-cost");
    const acaiBasePrice = document.getElementById("acai-base-price");
    const acaiTotalPrice = document.getElementById("acai-total-price");
    const acaiOrder = document.getElementById("acai-order");

    function getAcaiSelection() {

        const selected = acaiChecks
            .filter(input => input.checked)
            .map(input => input.value);

        const included = acaiSize && acaiSize.value === "1000"
            ? 6
            : 4;

        const extraCount = Math.max(0, selected.length - included);

        const extraPrice = extraCount * 0.50;
        const selectedOption = acaiSize
            ? acaiSize.options[acaiSize.selectedIndex]
            : null;
        const basePrice = selectedOption
            ? Number(selectedOption.dataset.price)
            : 0;
        const totalPrice = basePrice + extraPrice;

        return {
            selected,
            included,
            extraCount,
            extraPrice,
            basePrice,
            totalPrice
        };
    }

    function updateAcaiSummary() {

        if (!acaiSize) {
            return;
        }

        const data = getAcaiSelection();

        if (acaiCount) {
            acaiCount.textContent = String(data.selected.length);
        }

        if (acaiExtraCost) {
            acaiExtraCost.textContent = data.extraCount > 0
                ? `Adicionais extra: ${data.extraCount} × 0,50 € = ${data.extraPrice.toFixed(2).replace(".", ",")} €`
                : "Adicionais extra: 0,00 €";
        }

        if (acaiBasePrice) {
            acaiBasePrice.textContent =
                `Preço base: ${data.basePrice.toFixed(2).replace(".", ",")} €`;
        }

        if (acaiTotalPrice) {
            acaiTotalPrice.innerHTML =
                `<strong>Preço total: ${data.totalPrice.toFixed(2).replace(".", ",")} €</strong>`;
        }
    }

    if (acaiSize) {
        acaiSize.addEventListener("change", updateAcaiSummary);
    }

    acaiChecks.forEach(input => {
        input.addEventListener("change", updateAcaiSummary);
    });

    updateAcaiSummary();


    /* ENCOMENDAR AÇAÍ PELO WHATSAPP */

    if (acaiOrder) {

        acaiOrder.addEventListener("click", () => {

            const data = getAcaiSelection();
            const size = acaiSize.value;

            const toppings = data.selected.length
                ? data.selected.join(", ")
                : "Sem toppings";

            const message =
                `Olá! Gostaria de encomendar um açaí personalizado de ${size} ml.

Toppings escolhidos: ${toppings}.

Toppings incluídos: ${data.included}.
Toppings adicionais: ${data.extraCount}.
Valor dos toppings adicionais: ${data.extraPrice.toFixed(2).replace(".", ",")} €.
Preço base: ${data.basePrice.toFixed(2).replace(".", ",")} €.
Preço total: ${data.totalPrice.toFixed(2).replace(".", ",")} €.`;

            const url =
                `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank", "noopener,noreferrer");
        });
    }


    /* =====================================
       8. MILKSHAKE PERSONALIZADO
    ====================================== */

    const milkshakeOrder = document.getElementById("milkshake-order");

    if (milkshakeOrder) {

        milkshakeOrder.addEventListener("click", () => {

            const flavour = document.getElementById("milkshake-flavour");
            const topping = document.getElementById("milkshake-topping");

            if (!flavour || !topping) {
                return;
            }

            const message =
                `Olá! Gostaria de encomendar um milkshake de ${flavour.value}, com cobertura de ${topping.value}. O preço é 6,50 €.`;

            const url =
                `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank", "noopener,noreferrer");
        });
    }


    /* =====================================
       9. TRADUÇÕES
       Português é o idioma inicial.
    ====================================== */

    const translations = {

        en: {
            "Início": "Home",
            "Menu": "Menu",
            "Sobre nós": "About us",
            "Especial de Natal": "Christmas special",
            "Contactos": "Contact",
            "Encomendar agora": "Order now",
            "FEITO COM AMOR, SERVIDO COM CARINHO": "MADE WITH LOVE, SERVED WITH CARE",
            "Momentos doces,": "Sweet moments,",
            "sabores especiais!": "special flavours!",
            "O que te apetece hoje?": "What are you craving today?",
            "Descobrir o menu →": "Explore the menu →",
            "Fazer encomenda": "Place an order",
            "Bolos": "Cakes",
            "Doces": "Sweets",
            "Açaí": "Açaí",
            "Bebidas": "Drinks",
            "Salgados": "Savoury snacks",
            "Bolos de aniversário": "Celebration cakes",
            "Bolos de pote": "Cake jars",
            "Brigadeiros": "Brigadeiros",
            "Os favoritos da Preta": "Preta's favourites",
            "O nosso menu": "Our menu",
            "Bolos caseiros": "Homemade cakes",
            "Bolos simples recheados": "Simple filled cakes",
            "Doces e sobremesas": "Sweets and desserts",
            "Cone trufado": "Chocolate-filled cone",
            "Copo da felicidade": "Happiness dessert cup",
            "Morango da paixão": "Passion strawberry",
            "Mousse Brasileiro": "Brazilian mousse",
            "Açaí na garrafa": "Açaí in a bottle",
            "Cria o teu açaí!": "Build your own açaí!",
            "Tamanho": "Size",
            "Molhos": "Sauces",
            "Toppings secos": "Dry toppings",
            "Frutas": "Fruit",
            "Selecionaste": "You selected",
            "Bebidas": "Drinks",
            "Milkshake": "Milkshake",
            "Sabor": "Flavour",
            "Cobertura": "Topping",
            "Café": "Coffee",
            "Meia de leite": "Coffee with milk",
            "Capuccino da Preta": "Preta's cappuccino",
            "Chocolate Quente": "Hot chocolate",
            "Sumo Natural": "Fresh juice",
            "Tosta Mista": "Ham and cheese toastie",
            "Crepioca": "Crepioca",
            "Pãezinhos de queijo": "Brazilian cheese rolls",
            "Gelinho / sacolé gourmet": "Gourmet frozen treat",
            "Encomendar pelo WhatsApp": "Order via WhatsApp",
            "Encomendar agora": "Order now",
            "Ver localização →": "View location →",
            "Horário": "Opening hours",
            "Onde estamos": "Where to find us",
            "Fala connosco": "Contact us",
            "Terça a sexta: 14h – 19h": "Tuesday to Friday: 2 pm – 7 pm",
            "Sábado: 14h – 18h": "Saturday: 2 pm – 6 pm",
            "Domingo e segunda: Fechado": "Sunday and Monday: Closed",
            "Feito com amor ♡": "Made with love ♡",
            "Prestígio": "Prestige",
            "Chocolate Vulcão": "Chocolate Volcano",
            "Cenoura Vulcão": "Carrot Volcano",
            "Limão": "Lemon",
            "Fubá com goiabada": "Cornmeal cake with guava",
            "Milho": "Corn",
            "Mandioca": "Cassava",
            "Bolo de Brigadeiro": "Brigadeiro cake",
            "Cenoura com Chocolate": "Carrot with chocolate",
            "Leite Condensado": "Condensed milk",
            "Calda de morango": "Strawberry sauce",
            "Calda de chocolate": "Chocolate sauce",
            "Manteiga de amendoim": "Peanut butter",
            "Leite em Pó": "Milk powder",
            "Amendoim": "Peanuts",
            "Coco Ralado": "Desiccated coconut",
            "Banana": "Banana",
            "Uva": "Grapes",
            "Morango": "Strawberry",
            "Manga": "Mango",
            "Kiwi": "Kiwi",
            "Chocolate": "Chocolate",
            "Baunilha": "Vanilla",
            "Mel": "Honey",
            "Encomendar": "Order",
            "Preço sob consulta": "Price on request",
            "Preço sob consulta": "Price on request",
            "Apenas por encomenda": "Pre-order only"
        },

        fr: {
            "Início": "Accueil",
            "Menu": "Menu",
            "Sobre nós": "À propos",
            "Especial de Natal": "Spécial de Noël",
            "Contactos": "Contact",
            "Encomendar agora": "Commander",
            "FEITO COM AMOR, SERVIDO COM CARINHO": "FAIT AVEC AMOUR, SERVI AVEC SOIN",
            "Momentos doces,": "Des instants doux,",
            "sabores especiais!": "des saveurs uniques !",
            "O que te apetece hoje?": "Quelle gourmandise vous tente aujourd'hui ?",
            "Descobrir o menu →": "Découvrir le menu →",
            "Fazer encomenda": "Commander",
            "Bolos": "Gâteaux",
            "Doces": "Douceurs",
            "Açaí": "Açaï",
            "Bebidas": "Boissons",
            "Salgados": "Snacks salés",
            "Bolos de aniversário": "Gâteaux d'anniversaire",
            "Bolos de pote": "Gâteaux en pot",
            "Brigadeiros": "Brigadeiros",
            "Os favoritos da Preta": "Les favoris de Preta",
            "O nosso menu": "Notre menu",
            "Bolos caseiros": "Gâteaux maison",
            "Bolos simples recheados": "Gâteaux fourrés simples",
            "Doces e sobremesas": "Douceurs et desserts",
            "Cone trufado": "Cône fourré au chocolat",
            "Copo da felicidade": "Coupe du bonheur",
            "Morango da paixão": "Fraise de la passion",
            "Mousse Brasileiro": "Mousse brésilienne",
            "Açaí na garrafa": "Açaï en bouteille",
            "Cria o teu açaí!": "Composez votre açaï !",
            "Tamanho": "Taille",
            "Molhos": "Sauces",
            "Toppings secos": "Garnitures sèches",
            "Frutas": "Fruits",
            "Bebidas": "Boissons",
            "Milkshake": "Milkshake",
            "Sabor": "Parfum",
            "Cobertura": "Garniture",
            "Café": "Café",
            "Meia de leite": "Café au lait",
            "Capuccino da Preta": "Cappuccino de Preta",
            "Chocolate Quente": "Chocolat chaud",
            "Sumo Natural": "Jus frais",
            "Tosta Mista": "Croque-monsieur",
            "Crepioca": "Crepioca",
            "Pãezinhos de queijo": "Petits pains au fromage",
            "Gelinho / sacolé gourmet": "Glace brésilienne en sachet",
            "Encomendar pelo WhatsApp": "Commander par WhatsApp",
            "Encomendar agora": "Commander",
            "Ver localização →": "Voir l'emplacement →",
            "Horário": "Horaires",
            "Onde estamos": "Où nous trouver",
            "Fala connosco": "Contactez-nous",
            "Terça a sexta: 14h – 19h": "Mardi au vendredi : 14 h – 19 h",
            "Sábado: 14h – 18h": "Samedi : 14 h – 18 h",
            "Domingo e segunda: Fechado": "Dimanche et lundi : fermé",
            "Feito com amor ♡": "Fait avec amour ♡",
            "Prestígio": "Prestige",
            "Chocolate Vulcão": "Volcan au chocolat",
            "Cenoura Vulcão": "Volcan à la carotte",
            "Limão": "Citron",
            "Fubá com goiabada": "Gâteau de maïs à la goyave",
            "Milho": "Maïs",
            "Mandioca": "Manioc",
            "Bolo de Brigadeiro": "Gâteau au brigadeiro",
            "Cenoura com Chocolate": "Carotte au chocolat",
            "Leite Condensado": "Lait concentré",
            "Calda de morango": "Coulis de fraise",
            "Calda de chocolate": "Coulis de chocolat",
            "Manteiga de amendoim": "Beurre de cacahuète",
            "Leite em Pó": "Lait en poudre",
            "Amendoim": "Cacahuètes",
            "Coco Ralado": "Noix de coco râpée",
            "Banana": "Banane",
            "Uva": "Raisin",
            "Morango": "Fraise",
            "Manga": "Mangue",
            "Kiwi": "Kiwi",
            "Chocolate": "Chocolat",
            "Baunilha": "Vanille",
            "Mel": "Miel",
            "Encomendar": "Commander",
            "Preço sob consulta": "Prix sur demande",
            "Apenas por encomenda": "Sur commande uniquement"
        },

        es: {
            "Início": "Inicio",
            "Menu": "Menú",
            "Sobre nós": "Sobre nosotros",
            "Especial de Natal": "Especial de Navidad",
            "Contactos": "Contacto",
            "Encomendar agora": "Hacer un pedido",
            "FEITO COM AMOR, SERVIDO COM CARINHO": "HECHO CON AMOR, SERVIDO CON CARIÑO",
            "Momentos doces,": "Momentos dulces,",
            "sabores especiais!": "¡sabores especiales!",
            "O que te apetece hoje?": "¿Qué te apetece hoy?",
            "Descobrir o menu →": "Descubrir el menú →",
            "Fazer encomenda": "Hacer un pedido",
            "Bolos": "Tartas",
            "Doces": "Dulces",
            "Açaí": "Açaí",
            "Bebidas": "Bebidas",
            "Salgados": "Salados",
            "Bolos de aniversário": "Tartas de cumpleaños",
            "Bolos de pote": "Tartas en vaso",
            "Brigadeiros": "Brigadeiros",
            "Os favoritos da Preta": "Los favoritos de Preta",
            "O nosso menu": "Nuestro menú",
            "Bolos caseiros": "Tartas caseras",
            "Bolos simples recheados": "Tartas rellenas sencillas",
            "Doces e sobremesas": "Dulces y postres",
            "Cone trufado": "Cono relleno de chocolate",
            "Copo da felicidade": "Vaso de la felicidad",
            "Morango da paixão": "Fresa de la pasión",
            "Mousse Brasileiro": "Mousse brasileña",
            "Açaí na garrafa": "Açaí en botella",
            "Cria o teu açaí!": "¡Prepara tu açaí!",
            "Tamanho": "Tamaño",
            "Molhos": "Salsas",
            "Toppings secos": "Ingredientes secos",
            "Frutas": "Frutas",
            "Bebidas": "Bebidas",
            "Milkshake": "Batido",
            "Sabor": "Sabor",
            "Cobertura": "Cobertura",
            "Café": "Café",
            "Meia de leite": "Café con leche",
            "Capuccino da Preta": "Capuchino de Preta",
            "Chocolate Quente": "Chocolate caliente",
            "Sumo Natural": "Zumo natural",
            "Tosta Mista": "Sándwich mixto",
            "Crepioca": "Crepioca",
            "Pãezinhos de queijo": "Panecillos de queso",
            "Gelinho / sacolé gourmet": "Polo brasileño en bolsita",
            "Encomendar pelo WhatsApp": "Pedir por WhatsApp",
            "Encomendar agora": "Hacer un pedido",
            "Ver localização →": "Ver ubicación →",
            "Horário": "Horario",
            "Onde estamos": "Dónde estamos",
            "Fala connosco": "Contacta con nosotros",
            "Terça a sexta: 14h – 19h": "Martes a viernes: 14:00 – 19:00",
            "Sábado: 14h – 18h": "Sábado: 14:00 – 18:00",
            "Domingo e segunda: Fechado": "Domingo y lunes: cerrado",
            "Feito com amor ♡": "Hecho con amor ♡",
            "Prestígio": "Prestigio",
            "Chocolate Vulcão": "Volcán de chocolate",
            "Cenoura Vulcão": "Volcán de zanahoria",
            "Limão": "Limón",
            "Fubá com goiabada": "Bizcocho de maíz con guayaba",
            "Milho": "Maíz",
            "Mandioca": "Yuca",
            "Bolo de Brigadeiro": "Tarta de brigadeiro",
            "Cenoura com Chocolate": "Zanahoria con chocolate",
            "Leite Condensado": "Leche condensada",
            "Calda de morango": "Sirope de fresa",
            "Calda de chocolate": "Sirope de chocolate",
            "Manteiga de amendoim": "Crema de cacahuete",
            "Leite em Pó": "Leche en polvo",
            "Amendoim": "Cacahuetes",
            "Coco Ralado": "Coco rallado",
            "Banana": "Plátano",
            "Uva": "Uva",
            "Morango": "Fresa",
            "Manga": "Mango",
            "Kiwi": "Kiwi",
            "Chocolate": "Chocolate",
            "Baunilha": "Vainilla",
            "Mel": "Miel",
            "Encomendar": "Pedir",
            "Preço sob consulta": "Consultar precio",
            "Apenas por encomenda": "Solo por encargo"
        }
    };


    /* =====================================
       10. SISTEMA DE TRADUÇÃO
    ====================================== */

    const originalTextNodes = new WeakMap();

    function translatePage(language) {

        const dictionary = translations[language] || {};

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT
        );

        let node;

        while ((node = walker.nextNode())) {

            if (!originalTextNodes.has(node)) {
                originalTextNodes.set(node, node.nodeValue);
            }

            const original = originalTextNodes.get(node);
            const trimmed = original.trim();

            if (!trimmed) {
                continue;
            }

            const translated = dictionary[trimmed];

            if (translated) {

                const leading = original.match(/^\s*/)[0];
                const trailing = original.match(/\s*$/)[0];

                node.nodeValue = leading + translated + trailing;

            } else {

                node.nodeValue = original;
            }
        }

        document.documentElement.lang =
            language === "en" ? "en-GB" :
            language === "fr" ? "fr-FR" :
            language === "es" ? "es-ES" :
            "pt-PT";

        const titleMap = {
            pt: "PRETA MALUCA | Site Oficial - Bolos & Encantos",
            en: "PRETA MALUCA | Official Website - Cakes & Delights",
            fr: "PRETA MALUCA | Site officiel - Gâteaux & Douceurs",
            es: "PRETA MALUCA | Web oficial - Tartas y Dulces"
        };

        document.title = titleMap[language] || titleMap.pt;

        document.querySelectorAll(".language-button").forEach(button => {

            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));

        });
    }

    document.querySelectorAll(".language-button").forEach(button => {

        button.addEventListener("click", () => {
            translatePage(button.dataset.lang);
        });

    });


    /* =====================================
       11. MENSAGEM DE CONFIRMAÇÃO
    ====================================== */

    console.log("PRETA MALUCA - Website carregado com sucesso! 💛");

});
