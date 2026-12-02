
/* =========================================
   PRETA MALUCA - BOLOS & ENCANTOS
   JavaScript principal
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const WHATSAPP = "351935967955";
    let currentLanguage = "pt";

    const acaiLabels = {
        pt: {
            extra: "Adicionais extra",
            base: "Preço base",
            total: "Preço total",
            selected: "Toppings escolhidos",
            included: "Toppings incluídos",
            extraCount: "Toppings adicionais",
            extraValue: "Valor dos toppings adicionais",
            orderIntro: "Olá! Gostaria de encomendar um açaí personalizado",
            noToppings: "Sem toppings"
        },
        en: {
            "catalogTag": "CHOOSE YOUR TREAT",
            "catalogTitle": "The complete menu",
            "catalogIntro": "Explore our products, prices and available options.",
            "cakesTitle": "Cakes",
            "cakesIntro": "Cakes made with care for every occasion.",
            "birthdayCakes": "Celebration cakes",
            "customCakes": "Custom cakes - prices on request.",
            "homemadeCakes": "Homemade cakes",
            "filledCakes": "Simple filled cakes",
            "priceOnRequest": "Prices on request",
            "askPrice": "Enquire / Order",
            "sweetsTitle": "Sweets and desserts",
            "sweetsIntro": "Little moments of happiness.",
            "jarDescription": "Cake and filling layers.",
            "brigadeiroDescription": "Brazilian sweets.",
            "madeToOrder": "Available by pre-order only.",
            "seasonalMadeToOrder": "Only during strawberry season and by pre-order.",
            "askAvailability": "Check availability",
            "mousseDescription": "Creamy dessert.",
            "order": "Order",
            "acaiIntro": "Personalise your cup or choose the bottled option.",
            "bottleAcai": "Bottled açaí",
            "bottleAcaiDescription": "Bottle format.",
            "buildAcai": "Build your personalised açaí",
            "buildAcaiIntro": "Choose the size and your favourite toppings.",
            "chooseSize": "1. Choose the size",
            "includedNote": "Includes up to 4 toppings, including fruit and sauce. The 1000 ml size includes up to 6 toppings.",
            "toppings": "Sauces",
            "dryToppings": "Dry toppings",
            "fruits": "Fruit",
            "selectedAdditions": "Selected toppings",
            "acaiPriceNote": "Each topping above the included quantity costs 0.50 €. The 1000 ml size includes up to 6 toppings; the others include up to 4.",
            "sendAcaiOrder": "Send your choice via WhatsApp",
            "drinksTitle": "Drinks",
            "drinksIntro": "For every moment.",
            "winterOnly": "Available only in winter.",
            "summerOnly": "Summer special.",
            "milkshakeDescription": "Flavours: strawberry, chocolate or vanilla. Choose a topping.",
            "flavour": "Flavour",
            "topping": "Topping",
            "orderByWhatsapp": "Order via WhatsApp",
            "savouryTitle": "Savoury snacks",
            "savouryIntro": "Savoury options for any time.",
            "cheeseBreadDescription": "10 units.",
            "frozenTitle": "Frozen treats",
            "frozenIntro": "A creamy and refreshing option.",
            "FEITO COM AMOR, SERVIDO COM CARINHO": "MADE WITH LOVE, SERVED WITH CARE",
            "Dos bolos caseiros ao delicioso açaí, temos sempre algo especial para adoçar o teu dia.": "From homemade cakes to delicious açaí, we always have something special to sweeten your day.",
            "Visita-nos →": "Visit us →",
            "EDIÇÃO ESPECIAL": "SPECIAL EDITION",
            "Um Natal ainda mais docinho!": "A Christmas even sweeter!",
            "Descobre as nossas sobremesas especiais de Natal e torna a tua mesa ainda mais deliciosa.": "Discover our special Christmas desserts and make your table even more delicious.",
            "Consultar sobremesas →": "Explore desserts →",
            "A NOSSA HISTÓRIA": "OUR STORY",
            "Mais do que doces, momentos especiais.": "More than sweets, special moments.",
            "A PRETA MALUCA nasceu da paixão por criar momentos felizes através dos sabores.": "PRETA MALUCA was born from a passion for creating happy moments through flavour.",
            "Aqui encontras o carinho da doçaria brasileira, bolos preparados com dedicação e delícias para partilhar com quem mais gostas.": "Here you will find the warmth of Brazilian sweets, cakes made with dedication and treats to share with those you love.",
            "Cada encomenda é especial e cada cliente faz parte da nossa história.": "Every order is special and every customer is part of our story.",
            "ESTAMOS À TUA ESPERA": "WE ARE WAITING FOR YOU",
            "Vem adoçar o teu dia!": "Come sweeten your day!",
            "Visita-nos ou entra em contacto connosco.": "Visit us or get in touch.",
            "Onde estamos": "Where to find us",
            "Ver localização →": "View location →",
            "Enviar mensagem →": "Send message →",
            "Segue as nossas delícias!": "Follow our treats!",
            "Acompanha as novidades, os bolos e todas as nossas criações.": "Follow our news, cakes and all our creations.",
            "Explorar": "Explore",
            "Feito com amor e servido com carinho.": "Made with love and served with care.",
            "Website oficial da PRETA MALUCA": "Official PRETA MALUCA website",
            "Todos os direitos reservados. by Grazielly Guimarães": "All rights reserved. by Grazielly Guimarães",
            "Caseiros e de aniversário": "Homemade and celebration cakes",
            "Tosta Mista": "Ham and cheese toastie",
            "Taças e combinações deliciosas": "Delicious bowls and combinations",
            "Café, cappuccino e muito mais": "Coffee, cappuccino and much more",
            "Pequenas delícias salgadas": "Small savoury treats",
            "Preços por tamanho": "Prices by size",
            "Pequenos salgados artesanais": "Small handmade savoury snacks",
            "Bolos caseiros, recheados e de aniversário.": "Homemade, filled and celebration cakes.",
            "Vários tamanhos, frutas e adicionais.": "Various sizes, fruits and toppings.",
            "Café, cappuccino, milkshake e outras bebidas.": "Coffee, cappuccino, milkshake and other drinks.",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Ham and cheese toastie, crepioca and cheese rolls.",
            "Uma delícia cremosa e refrescante por 3,50 €.": "A creamy, refreshing treat for 3.50 €.",
            "🍰 Bolos caseiros & Açaí": "🍰 Homemade cakes & Açaí",
            "🚗 Também disponível no Uber Eats!": "🚗 Also available on Uber Eats!",
            "ESCOLHE A TUA DELÍCIA": "CHOOSE YOUR TREAT",
            extra: "Extra toppings",
            base: "Base price",
            total: "Total price",
            selected: "Selected toppings",
            included: "Included toppings",
            extraCount: "Extra toppings",
            extraValue: "Value of extra toppings",
            orderIntro: "Hello! I would like to order a personalised açaí",
            noToppings: "No toppings"
        },
        fr: {
            "catalogTag": "CHOISISSEZ VOTRE GOURMANDISE",
            "catalogTitle": "Le menu complet",
            "catalogIntro": "Découvrez nos produits, nos prix et les options disponibles.",
            "cakesTitle": "Gâteaux",
            "cakesIntro": "Des gâteaux préparés avec soin pour toutes les occasions.",
            "birthdayCakes": "Gâteaux d'anniversaire",
            "customCakes": "Gâteaux personnalisés - prix sur demande.",
            "homemadeCakes": "Gâteaux maison",
            "filledCakes": "Gâteaux fourrés simples",
            "priceOnRequest": "Prix sur demande",
            "askPrice": "Demander / Commander",
            "sweetsTitle": "Douceurs et desserts",
            "sweetsIntro": "Petits moments de bonheur.",
            "jarDescription": "Couches de gâteau et garniture.",
            "brigadeiroDescription": "Douceurs brésiliennes.",
            "madeToOrder": "Disponible uniquement sur commande.",
            "seasonalMadeToOrder": "Seulement pendant la saison des fraises et sur commande.",
            "askAvailability": "Voir la disponibilité",
            "mousseDescription": "Dessert crémeux.",
            "order": "Commander",
            "acaiIntro": "Personnalisez votre coupe ou choisissez le format en bouteille.",
            "bottleAcai": "Açaï en bouteille",
            "bottleAcaiDescription": "Format bouteille.",
            "buildAcai": "Composez votre açaï personnalisé",
            "buildAcaiIntro": "Choisissez la taille et vos garnitures préférées.",
            "chooseSize": "1. Choisissez la taille",
            "includedNote": "Inclut jusqu'à 4 garnitures, fruit et sauce compris. La taille de 1000 ml inclut jusqu'à 6 garnitures.",
            "toppings": "Sauces",
            "dryToppings": "Garnitures sèches",
            "fruits": "Fruits",
            "selectedAdditions": "Garnitures sélectionnées",
            "acaiPriceNote": "Chaque garniture au-delà de la quantité incluse coûte 0,50 €. La taille de 1000 ml inclut jusqu'à 6 garnitures ; les autres en incluent jusqu'à 4.",
            "sendAcaiOrder": "Envoyer votre choix par WhatsApp",
            "drinksTitle": "Boissons",
            "drinksIntro": "Pour accompagner chaque moment.",
            "winterOnly": "Disponible uniquement en hiver.",
            "summerOnly": "Spécial été.",
            "milkshakeDescription": "Saveurs : fraise, chocolat ou vanille. Choisissez une garniture.",
            "flavour": "Saveur",
            "topping": "Garniture",
            "orderByWhatsapp": "Commander par WhatsApp",
            "savouryTitle": "Snacks salés",
            "savouryIntro": "Options salées à toute heure.",
            "cheeseBreadDescription": "10 unités.",
            "frozenTitle": "Glaces",
            "frozenIntro": "Une option crémeuse et rafraîchissante.",
            "Dos bolos caseiros ao delicioso açaí, temos sempre algo especial para adoçar o teu dia.": "Des gâteaux maison à l’açaï délicieux, nous avons toujours quelque chose de spécial pour égayer votre journée.",
            "Visita-nos →": "Nous rendre visite →",
            "EDIÇÃO ESPECIAL": "ÉDITION SPÉCIAL",
            "Um Natal ainda mais docinho!": "Un Noël encore plus gourmand !",
            "Descobre as nossas sobremesas especiais de Natal e torna a tua mesa ainda mais deliciosa.": "Découvrez nos desserts spéciaux de Noël et rendez votre table encore plus gourmande.",
            "Consultar sobremesas →": "Découvrir les desserts →",
            "A NOSSA HISTÓRIA": "NOTRE HISTOIRE",
            "Mais do que doces, momentos especiais.": "Plus que des douceurs, des moments spéciaux.",
            "A PRETA MALUCA nasceu da paixão por criar momentos felizes através dos sabores.": "PRETA MALUCA est née de la passion de créer des moments heureux à travers les saveurs.",
            "Aqui encontras o carinho da doçaria brasileira, bolos preparados com dedicação e delícias para partilhar com quem mais gostas.": "Ici, vous trouverez toute la tendresse des douceurs brésiliennes, des gâteaux préparés avec soin et des délices à partager.",
            "Cada encomenda é especial e cada cliente faz parte da nossa história.": "Chaque commande est spéciale et chaque client fait partie de notre histoire.",
            "ESTAMOS À TUA ESPERA": "NOUS VOUS ATTENDONS",
            "Vem adoçar o teu dia!": "Venez adoucir votre journée !",
            "Visita-nos ou entra em contacto connosco.": "Rendez-nous visite ou contactez-nous.",
            "Onde estamos": "Où nous trouver",
            "Ver localização →": "Voir l'emplacement →",
            "Enviar mensagem →": "Envoyer un message →",
            "Segue as nossas delícias!": "Suivez nos gourmandises !",
            "Acompanha as novidades, os bolos e todas as nossas criações.": "Suivez nos nouveautés, nos gâteaux et toutes nos créations.",
            "Explorar": "Découvrir",
            "Feito com amor e servido com carinho.": "Fait avec amour et servi avec soin.",
            "Website oficial da PRETA MALUCA": "Site officiel de PRETA MALUCA",
            "Todos os direitos reservados. by Grazielly Guimarães": "Tous droits réservés. by Grazielly Guimarães",
            "ESCOLHE A TUA DELÍCIA": "CHOISISSEZ VOTRE GOURMANDISE",
            extra: "Garnitures supplémentaires",
            base: "Prix de base",
            total: "Prix total",
            selected: "Garnitures choisies",
            included: "Garnitures incluses",
            extraCount: "Garnitures supplémentaires",
            extraValue: "Valeur des garnitures supplémentaires",
            orderIntro: "Bonjour ! Je voudrais commander un açaï personnalisé",
            noToppings: "Sans garniture"
        },
        es: {
            "catalogTag": "ELIGE TU DELICIA",
            "catalogTitle": "El menú completo",
            "catalogIntro": "Consulta nuestros productos, precios y opciones disponibles.",
            "cakesTitle": "Tartas",
            "cakesIntro": "Tartas preparadas con cariño para todas las ocasiones.",
            "birthdayCakes": "Tartas de cumpleaños",
            "customCakes": "Tartas personalizadas - precios bajo consulta.",
            "homemadeCakes": "Tartas caseras",
            "filledCakes": "Tartas rellenas sencillas",
            "priceOnRequest": "Precios bajo consulta",
            "askPrice": "Consultar / Pedir",
            "sweetsTitle": "Dulces y postres",
            "sweetsIntro": "Pequeños momentos de felicidad.",
            "jarDescription": "Capas de tarta y relleno.",
            "brigadeiroDescription": "Dulces brasileños.",
            "madeToOrder": "Disponible solo por encargo.",
            "seasonalMadeToOrder": "Solo en temporada de fresas y por encargo.",
            "askAvailability": "Consultar disponibilidad",
            "mousseDescription": "Postre cremoso.",
            "order": "Pedir",
            "acaiIntro": "Personaliza tu vaso o elige la opción en botella.",
            "bottleAcai": "Açaí en botella",
            "bottleAcaiDescription": "Formato botella.",
            "buildAcai": "Prepara tu açaí personalizado",
            "buildAcaiIntro": "Elige el tamaño y tus ingredientes favoritos.",
            "chooseSize": "1. Elige el tamaño",
            "includedNote": "Incluye hasta 4 ingredientes, contando fruta y cobertura. El tamaño de 1000 ml incluye hasta 6.",
            "toppings": "Coberturas",
            "dryToppings": "Ingredientes secos",
            "fruits": "Frutas",
            "selectedAdditions": "Ingredientes seleccionados",
            "acaiPriceNote": "Cada ingrediente adicional a la cantidad incluida cuesta 0,50 €. El tamaño de 1000 ml incluye hasta 6 ingredientes; los demás incluyen hasta 4.",
            "sendAcaiOrder": "Enviar elección por WhatsApp",
            "drinksTitle": "Bebidas",
            "drinksIntro": "Para acompañar cualquier momento.",
            "winterOnly": "Disponible solo en invierno.",
            "summerOnly": "Especial de verano.",
            "milkshakeDescription": "Sabores: fresa, chocolate o vainilla. Elige una cobertura.",
            "flavour": "Sabor",
            "topping": "Cobertura",
            "orderByWhatsapp": "Pedir por WhatsApp",
            "savouryTitle": "Salados",
            "savouryIntro": "Opciones saladas para cualquier hora.",
            "cheeseBreadDescription": "10 unidades.",
            "frozenTitle": "Helados",
            "frozenIntro": "Una opción cremosa y refrescante.",
            "Dos bolos caseiros ao delicioso açaí, temos sempre algo especial para adoçar o teu dia.": "De las tartas caseras al delicioso açaí, siempre tenemos algo especial para endulzar tu día.",
            "Visita-nos →": "Visítanos →",
            "EDIÇÃO ESPECIAL": "EDICIÓN ESPECIAL",
            "Um Natal ainda mais docinho!": "¡Una Navidad aún más dulce!",
            "Descobre as nossas sobremesas especiais de Natal e torna a tua mesa ainda mais deliciosa.": "Descubre nuestros postres especiales de Navidad y haz tu mesa aún más deliciosa.",
            "Consultar sobremesas →": "Consultar postres →",
            "A NOSSA HISTÓRIA": "NUESTRA HISTORIA",
            "Mais do que doces, momentos especiais.": "Más que dulces, momentos especiales.",
            "A PRETA MALUCA nasceu da paixão por criar momentos felizes através dos sabores.": "PRETA MALUCA nació de la pasión por crear momentos felices a través de los sabores.",
            "Aqui encontras o carinho da doçaria brasileira, bolos preparados com dedicação e delícias para partilhar com quem mais gostas.": "Aquí encontrarás el cariño de la repostería brasileña, tartas preparadas con dedicación y delicias para compartir.",
            "Cada encomenda é especial e cada cliente faz parte da nossa história.": "Cada pedido es especial y cada cliente forma parte de nuestra historia.",
            "ESTAMOS À TUA ESPERA": "TE ESTAMOS ESPERANDO",
            "Vem adoçar o teu dia!": "¡Ven a endulzar tu día!",
            "Visita-nos ou entra em contacto connosco.": "Visítanos o ponte en contacto con nosotros.",
            "Onde estamos": "Dónde estamos",
            "Ver localização →": "Ver ubicación →",
            "Enviar mensagem →": "Enviar mensaje →",
            "Segue as nossas delícias!": "¡Sigue nuestras delicias!",
            "Acompanha as novidades, os bolos e todas as nossas criações.": "Sigue las novedades, las tartas y todas nuestras creaciones.",
            "Explorar": "Explorar",
            "Feito com amor e servido com carinho.": "Hecho con amor y servido con cariño.",
            "Website oficial da PRETA MALUCA": "Web oficial de PRETA MALUCA",
            "Todos os direitos reservados. by Grazielly Guimarães": "Todos los derechos reservados. by Grazielly Guimarães",
            "ESCOLHE A TUA DELÍCIA": "ELIGE TU DELICIA",
            extra: "Ingredientes extra",
            base: "Precio base",
            total: "Precio total",
            selected: "Ingredientes elegidos",
            included: "Ingredientes incluidos",
            extraCount: "Ingredientes adicionales",
            extraValue: "Valor de los ingredientes adicionales",
            orderIntro: "¡Hola! Quisiera pedir un açaí personalizado",
            noToppings: "Sin ingredientes"
        }
    };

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
        const labels = acaiLabels[currentLanguage] || acaiLabels.pt;

        if (acaiCount) {
            acaiCount.textContent = String(data.selected.length);
        }

        if (acaiExtraCost) {
            acaiExtraCost.textContent = data.extraCount > 0
                ? `${labels.extra}: ${data.extraCount} × 0,50 € = ${data.extraPrice.toFixed(2).replace(".", ",")} €`
                : `${labels.extra}: 0,00 €`;
        }

        if (acaiBasePrice) {
            acaiBasePrice.textContent =
                `${labels.base}: ${data.basePrice.toFixed(2).replace(".", ",")} €`;
        }

        if (acaiTotalPrice) {
            acaiTotalPrice.innerHTML =
                `<strong>${labels.total}: ${data.totalPrice.toFixed(2).replace(".", ",")} €</strong>`;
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
            const labels = acaiLabels[currentLanguage] || acaiLabels.pt;

            const toppings = data.selected.length
                ? data.selected.join(", ")
                : labels.noToppings;

            const message =
                `${labels.orderIntro} de ${size} ml.

${labels.selected}: ${toppings}.

${labels.included}: ${data.included}.
${labels.extraCount}: ${data.extraCount}.
${labels.extraValue}: ${data.extraPrice.toFixed(2).replace(".", ",")} €.
${labels.base}: ${data.basePrice.toFixed(2).replace(".", ",")} €.
${labels.total}: ${data.totalPrice.toFixed(2).replace(".", ",")} €.`;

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

        currentLanguage = language;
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

            const normalized = trimmed.replace(/\s+/g, " ");
            const translated = dictionary[normalized] || dictionary[trimmed];

            if (translated) {

                const leading = original.match(/^\s*/)[0];
                const trailing = original.match(/\s*$/)[0];

                node.nodeValue = leading + translated + trailing;

            } else {

                node.nodeValue = original;
            }
        }

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        updateAcaiSummary();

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
