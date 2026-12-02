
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
            "UM MUNDO DE SABORES": "A WORLD OF FLAVOURS",
            "Descobre as delícias que preparámos especialmente para ti.": "Discover the treats we prepared especially for you.",
            "Brigadeiros e sobremesas": "Brigadeiros and desserts",
            "Especial": "Special",
            "BOLOS": "CAKES",
            "DOCES": "SWEETS",
            "GELADOS": "FROZEN TREATS",
            "Sob consulta": "On request",
            "Bolos personalizados para tornar cada celebração inesquecível.": "Personalised cakes to make every celebration unforgettable.",
            "Camadas deliciosas de bolo e recheio para adoçar qualquer momento.": "Delicious layers of cake and filling to sweeten every moment.",
            "Os tradicionais docinhos brasileiros, feitos com muito carinho.": "Traditional Brazilian sweets, made with great care.",
            "Escolhe o tamanho, as frutas e os teus adicionais favoritos.": "Choose the size, fruit and your favourite toppings.",
            "Açaí personalizado": "Personalised açaí",
            "Dez pãezinhos de queijo, perfeitos para acompanhar o teu café.": "Ten cheese rolls, perfect to enjoy with your coffee.",
            "Uma delícia gourmet cremosa e refrescante para qualquer momento.": "A creamy and refreshing gourmet treat for any moment.",
            "Consultar menu completo →": "View complete menu →",
            "TUDO O QUE TEMOS PARA TI": "EVERYTHING WE HAVE FOR YOU",
            "Consulta as nossas opções e escolhe a tua próxima delícia.": "Explore our options and choose your next treat.",
            "Brigadeiros, mousse, bolos de pote e muito mais.": "Brigadeiros, mousse, cake jars and much more.",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Ham and cheese toastie, crepioca and cheese rolls.",
            "Bolos feitos com carinho": "Cakes made with care",
            "Ingredientes selecionados": "Carefully selected ingredients",
            "Sabor brasileiro em Santo Tirso": "Brazilian flavour in Santo Tirso",
            "Leite condensado": "Condensed milk",
            "Leite Condensado": "Condensed milk",
            "Calda de morango": "Strawberry sauce",
            "Calda de chocolate": "Chocolate sauce",
            "Morango": "Strawberry",
            "Chocolate": "Chocolate",
            "Baunilha": "Vanilla",
            "Paçoca": "Peanut brittle",
            "Pintarolas": "Sprinkles",
            "Granola": "Granola",
            "Marshmallow": "Marshmallow",
            "Escamas de chocolate ao leite": "Milk chocolate flakes",
            "Morango (dependendo da época)": "Strawberry (subject to season)",
            "Adicionais selecionados": "Selected toppings",
            "Adicionais extra": "Extra toppings",
            "Preço base": "Base price",
            "Preço total": "Total price",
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
            "UM MUNDO DE SABORES": "UN MONDE DE SAVEURS",
            "Descobre as delícias que preparámos especialmente para ti.": "Découvrez les gourmandises que nous avons préparées spécialement pour vous.",
            "Brigadeiros e sobremesas": "Brigadeiros et desserts",
            "Especial": "Spécial",
            "BOLOS": "GÂTEAUX",
            "DOCES": "DOUCEURS",
            "GELADOS": "GLACES",
            "Sob consulta": "Sur demande",
            "Bolos personalizados para tornar cada celebração inesquecível.": "Gâteaux personnalisés pour rendre chaque célébration inoubliable.",
            "Camadas deliciosas de bolo e recheio para adoçar qualquer momento.": "Couches délicieuses de gâteau et garniture pour adoucir chaque moment.",
            "Os tradicionais docinhos brasileiros, feitos com muito carinho.": "Les douceurs brésiliennes traditionnelles, préparées avec soin.",
            "Escolhe o tamanho, as frutas e os teus adicionais favoritos.": "Choisissez la taille, les fruits et vos garnitures préférées.",
            "Açaí personalizado": "Açaï personnalisé",
            "Dez pãezinhos de queijo, perfeitos para acompanhar o teu café.": "Dix petits pains au fromage, parfaits avec votre café.",
            "Uma delícia gourmet cremosa e refrescante para qualquer momento.": "Une gourmandise crémeuse et rafraîchissante pour chaque moment.",
            "Consultar menu completo →": "Voir le menu complet →",
            "TUDO O QUE TEMOS PARA TI": "TOUT CE QUE NOUS AVONS POUR VOUS",
            "Consulta as nossas opções e escolhe a tua próxima delícia.": "Découvrez nos options et choisissez votre prochaine gourmandise.",
            "Brigadeiros, mousse, bolos de pote e muito mais.": "Brigadeiros, mousse, gâteaux en pot et bien plus.",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Croque-monsieur, crepioca et petits pains au fromage.",
            "Bolos feitos com carinho": "Gâteaux faits avec soin",
            "Ingredientes selecionados": "Ingrédients soigneusement sélectionnés",
            "Sabor brasileiro em Santo Tirso": "Saveur brésilienne à Santo Tirso",
            "Leite condensado": "Lait concentré",
            "Leite Condensado": "Lait concentré",
            "Calda de morango": "Coulis de fraise",
            "Calda de chocolate": "Coulis de chocolat",
            "Morango": "Fraise",
            "Chocolate": "Chocolat",
            "Baunilha": "Vanille",
            "Paçoca": "Pâte d'arachide",
            "Pintarolas": "Pailletes",
            "Granola": "Granola",
            "Marshmallow": "Guimauve",
            "Escamas de chocolate ao leite": "Écailles de chocolat au lait",
            "Morango (dependendo da época)": "Fraise (selon la saison)",
            "Adicionais selecionados": "Garnitures sélectionnées",
            "Adicionais extra": "Garnitures supplémentaires",
            "Preço base": "Prix de base",
            "Preço total": "Prix total",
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
            "UM MUNDO DE SABORES": "UN MUNDO DE SABORES",
            "Descobre as delícias que preparámos especialmente para ti.": "Descubre las delicias que hemos preparado especialmente para ti.",
            "Brigadeiros e sobremesas": "Brigadeiros y postres",
            "Especial": "Especial",
            "BOLOS": "TARTAS",
            "DOCES": "DULCES",
            "GELADOS": "HELADOS",
            "Sob consulta": "Bajo consulta",
            "Bolos personalizados para tornar cada celebração inesquecível.": "Tartas personalizadas para hacer cada celebración inolvidable.",
            "Camadas deliciosas de bolo e recheio para adoçar qualquer momento.": "Deliciosas capas de tarta y relleno para endulzar cualquier momento.",
            "Os tradicionais docinhos brasileiros, feitos com muito carinho.": "Los tradicionales dulces brasileños, hechos con mucho cariño.",
            "Escolhe o tamanho, as frutas e os teus adicionais favoritos.": "Elige el tamaño, las frutas y tus ingredientes favoritos.",
            "Açaí personalizado": "Açaí personalizado",
            "Dez pãezinhos de queijo, perfeitos para acompanhar o teu café.": "Diez panecillos de queso, perfectos para acompañar tu café.",
            "Uma delícia gourmet cremosa e refrescante para qualquer momento.": "Una delicia gourmet cremosa y refrescante para cualquier momento.",
            "Consultar menu completo →": "Consultar menú completo →",
            "TUDO O QUE TEMOS PARA TI": "TODO LO QUE TENEMOS PARA TI",
            "Consulta as nossas opções e escolhe a tua próxima delícia.": "Consulta nuestras opciones y elige tu próxima delicia.",
            "Brigadeiros, mousse, bolos de pote e muito mais.": "Brigadeiros, mousse, tartas en vaso y mucho más.",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Sándwich mixto, crepioca y panecillos de queso.",
            "Bolos feitos com carinho": "Tartas hechas con cariño",
            "Ingredientes selecionados": "Ingredientes seleccionados",
            "Sabor brasileiro em Santo Tirso": "Sabor brasileño en Santo Tirso",
            "Leite condensado": "Leche condensada",
            "Leite Condensado": "Leche condensada",
            "Calda de morango": "Sirope de fresa",
            "Calda de chocolate": "Sirope de chocolate",
            "Morango": "Fresa",
            "Chocolate": "Chocolate",
            "Baunilha": "Vainilla",
            "Paçoca": "Maní caramelizado",
            "Pintarolas": "Lentejas de chocolate",
            "Granola": "Granola",
            "Marshmallow": "Malvavisco",
            "Escamas de chocolate ao leite": "Láminas de chocolate con leche",
            "Morango (dependendo da época)": "Fresa (según la temporada)",
            "Adicionais selecionados": "Ingredientes seleccionados",
            "Adicionais extra": "Ingredientes extra",
            "Preço base": "Precio base",
            "Preço total": "Precio total",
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

        footerCopyright.innerHTML =
            `© ${new Date().getFullYear()} PRETA MALUCA - Bolos & Encantos. ` +
            `<span data-i18n="copyrightRights">Todos os direitos reservados.</span> ` +
            `by Grazielly Guimarães`;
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

            const milkshakeLabels = {
                pt: ["Olá! Gostaria de encomendar um milkshake de", "com cobertura de", "O preço é"],
                en: ["Hello! I would like to order a milkshake with", "and topping", "The price is"],
                fr: ["Bonjour ! Je voudrais commander un milk-shake à", "avec la garniture", "Le prix est"],
                es: ["¡Hola! Quisiera pedir un batido de", "con cobertura de", "El precio es"]
            };
            const labels = milkshakeLabels[currentLanguage] || milkshakeLabels.pt;
            const translateValue = value => {
                const dictionary = translations[currentLanguage] || {};
                return dictionary[value] || value;
            };

            const message =
                `${labels[0]} ${translateValue(flavour.value)}, ${labels[1]} ${translateValue(topping.value)}. ${labels[2]} 6,50 €.`;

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

    Object.assign(translations.en, {
        "copyrightRights": "All rights reserved.",
        "🚗 Também disponível no Uber Eats!": "🚗 Also available on Uber Eats!",
        "Dos bolos caseiros ao delicioso açaí, temos sempre algo especial para adoçar o teu dia.": "From homemade cakes to delicious açaí, we always have something special to sweeten your day.",
        "UM MUNDO DE SABORES": "A WORLD OF FLAVOURS",
        "Descobre as delícias que preparámos especialmente para ti.": "Discover the treats we prepared especially for you.",
        "BOLOS": "CAKES",
        "DOCES": "SWEETS",
        "AÇAÍ": "AÇAÍ",
        "SALGADOS": "SAVOURY SNACKS",
        "GELADOS": "FROZEN TREATS",
        "Preços por tamanho": "Prices by size",
        "1,00 € / unidade": "1.00 € / unit",
        "10 por 5,00 €": "10 for 5.00 €",
        "Consultar menu completo →": "View complete menu →",
        "TUDO O QUE TEMOS PARA TI": "EVERYTHING WE HAVE FOR YOU",
        "ESCOLHE A TUA DELÍCIA": "CHOOSE YOUR TREAT",
        "O menu completo": "Complete menu",
        "Consulta os nossos produtos, preços e opções disponíveis.": "Explore our products, prices and available options.",
        "Bolos preparados com carinho para todas as ocasiões.": "Cakes prepared with care for every occasion.",
        "Bolos personalizados — valores sob consulta.": "Personalised cakes — prices on request.",
        "Consultar / Encomendar": "Enquire / Order",
        "Valores sob consulta": "Prices on request",
        "Bolos recheados simples": "Simple filled cakes",
        "Bolo de Brigadeiro": "Brigadeiro cake",
        "Bolos de pote": "Cake jars",
        "Pequenos momentos de felicidade.": "Little moments of happiness.",
        "Cone trufado": "Chocolate-filled cone",
        "Copo da felicidade": "Happiness dessert cup",
        "Morango da paixão": "Passion strawberry",
        "Apenas na época dos morangos e por encomenda.": "Only during strawberry season and by pre-order.",
        "Consultar disponibilidade": "Check availability",
        "Mousse Brasileiro — 250 ml": "Brazilian mousse — 250 ml",
        "Inclui até 4 adicionais, contando com fruta e cobertura. No tamanho de 1000 ml, inclui até 6 adicionais.": "Includes up to 4 toppings, including fruit and sauce. The 1000 ml size includes up to 6 toppings.",
        "Cada adicional acima da quantidade incluída custa 0,50 €. O tamanho de 1000 ml inclui até 6 adicionais; os restantes incluem até 4.": "Each topping above the included quantity costs 0.50 €. The 1000 ml size includes up to 6 toppings; the others include up to 4.",
        "Enviar escolha pelo WhatsApp": "Send choice via WhatsApp",
        "Para acompanhar qualquer momento.": "To accompany any moment.",
        "Sumo Natural — Especial Verão": "Fresh Juice — Summer Special",
        "Leite condensado": "Condensed milk",
        "Leite Condensado": "Condensed milk",
        "Pãezinhos de queijo": "Brazilian cheese rolls",
        "Uma delícia cremosa e refrescante por 3,50 €.": "A creamy and refreshing treat for 3.50 €.",
        "EDIÇÃO ESPECIAL": "SPECIAL EDITION",
        "Descobre as nossas sobremesas especiais de Natal e torna a tua mesa ainda mais deliciosa.": "Discover our special Christmas desserts and make your table even more delicious.",
        "Consultar sobremesas →": "Explore desserts →",
        "A NOSSA HISTÓRIA": "OUR STORY",
        "Um Natal ainda mais": "A Christmas even sweeter",
        "Vem adoçar o teu dia!": "Come sweeten your day!",
        "Visita-nos ou entra em contacto connosco.": "Visit us or get in touch.",
        "ESTAMOS À TUA ESPERA": "WE ARE WAITING FOR YOU",
        "Feito com amor e servido com carinho.": "Made with love and served with care.",
        "Website oficial da PRETA MALUCA": "Official PRETA MALUCA website",
        "Bolos & Encantos": "Cakes & Delights",
        "Segu": "Follow",
        "Segue as nossas delícias!": "Follow our treats!",
        "Todos os direitos reservados. by Grazielly Guimarães": "All rights reserved. by Grazielly Guimarães",
        "FEITOS PARA TE CONQUISTAR": "MADE TO WIN YOU OVER",
        "Os favoritos da Preta": "Preta's favourites",
        "Algumas das nossas delícias mais especiais.": "Some of our most special treats.",
        "Bolos feitos": "Cakes made",
        "com carinho": "with care",
        "Ingredientes": "Ingredients",
        "selecionados": "carefully selected",
        "Sabor brasileiro": "Brazilian flavour",
        "em Santo Tirso": "in Santo Tirso",
        "Caseiros e de aniversário": "Homemade and celebration cakes",
        "Brigadeiros e sobremesas": "Brigadeiros and desserts",
        "Taças e combinações deliciosas": "Delicious bowls and combinations",
        "Café, cappuccino e muito mais": "Coffee, cappuccino and much more",
        "Pequenas delícias salgadas": "Small savoury treats",
        "Especial": "Special",
        "Bolos personalizados para tornar cada celebração inesquecível.": "Personalised cakes to make every celebration unforgettable.",
        "Sob consulta": "On request",
        "Encomendar →": "Order →",
        "Camadas deliciosas de bolo e recheio para adoçar qualquer momento.": "Delicious layers of cake and filling to sweeten any moment.",
        "Os tradicionais docinhos brasileiros, feitos com muito carinho.": "Traditional Brazilian sweets, made with great care.",
        "Escolhe o tamanho, as frutas e os teus adicionais favoritos.": "Choose the size, fruit and your favourite toppings.",
        "Açaí personalizado": "Personalised açaí",
        "Dez pãezinhos de queijo, perfeitos para acompanhar o teu café.": "Ten cheese rolls, perfect to enjoy with your coffee.",
        "10 por 5,00 €": "10 for 5.00 €",
        "Uma delícia gourmet cremosa e refrescante para qualquer momento.": "A creamy and refreshing gourmet treat for any moment.",
        "O nosso menu": "Our menu",
        "Consulta as nossas opções e escolhe a tua próxima delícia.": "Explore our options and choose your next treat.",
        "Bolos caseiros, recheados e de aniversário.": "Homemade, filled and celebration cakes.",
        "Brigadeiros, mousse, bolos de pote e muito mais.": "Brigadeiros, mousse, cake jars and much more.",
        "Vários tamanhos, frutas e adicionais.": "Various sizes, fruit and toppings.",
        "Café, cappuccino, milkshake e outras bebidas.": "Coffee, cappuccino, milkshake and other drinks.",
        "Pequenos momentos de felicidade.": "Little moments of happiness.",
        "Camadas de bolo e recheio.": "Layers of cake and filling.",
        "Docinhos brasileiros.": "Brazilian sweets.",
        "Cone trufado": "Chocolate-filled cone",
        "Disponível apenas por encomenda.": "Available by pre-order only.",
        "Copo da felicidade": "Happiness dessert cup",
        "Morango da paixão": "Passion strawberry",
        "Apenas na época dos morangos e por encomenda.": "Only during strawberry season and by pre-order.",
        "Consultar disponibilidade": "Check availability",
        "Mousse Brasileiro — 250 ml": "Brazilian mousse — 250 ml",
        "Sobremesa cremosa.": "Creamy dessert.",
        "Personaliza o teu copo ou escolhe a opção em garrafa.": "Personalise your cup or choose the bottled option.",
        "Formato garrafa.": "Bottle format.",
        "Monta o teu açaí personalizado": "Build your personalised açaí",
        "Escolhe o tamanho e os teus adicionais favoritos.": "Choose the size and your favourite toppings.",
        "1. Escolhe o tamanho": "1. Choose the size",
        "Coberturas": "Toppings",
        "Secos": "Dry toppings",
        "Nutella": "Nutella",
        "Mel": "Honey",
        "Paçoca": "Peanut brittle",
        "Pintarolas": "Sprinkles",
        "Amendoim": "Peanuts",
        "Coco Ralado": "Desiccated coconut",
        "Escamas de chocolate ao leite": "Milk chocolate flakes",
        "Banana": "Banana",
        "Uva": "Grapes",
        "Morango (dependendo da época)": "Strawberry (subject to season)",
        "Manga": "Mango",
        "Kiwi": "Kiwi",
        "Adicionais selecionados": "Selected toppings",
        "Disponível somente no inverno.": "Available only in winter.",
        "Especial de verão.": "Summer special.",
        "Sabores: morango, chocolate ou baunilha. Escolhe uma cobertura.": "Flavours: strawberry, chocolate or vanilla. Choose a topping.",
        "Mel": "Honey",
        "Opções salgadas para qualquer hora.": "Savoury options for any time.",
        "10 unidades.": "10 units.",
        "Gelados": "Frozen treats",
        "Uma opção cremosa e refrescante.": "A creamy and refreshing option.",
        "Um Natal ainda mais": "A Christmas even sweeter",
        "docinho!": "treat!",
        "Mais do que doces,": "More than sweets,",
        "momentos especiais.": "special moments.",
        "A PRETA MALUCA nasceu da paixão por criar": "PRETA MALUCA was born from a passion for creating",
        "momentos felizes através dos sabores.": "happy moments through flavour.",
        "Aqui encontras o carinho da doçaria brasileira,": "Here you will find the warmth of Brazilian confectionery,",
        "bolos preparados com dedicação e delícias": "cakes prepared with dedication and treats",
        "para partilhar com quem mais gostas.": "to share with those you love.",
        "Cada encomenda é especial e cada cliente": "Every order is special and every customer",
        "faz parte da nossa história.": "is part of our story.",
        "Largo Coronel Baptista Coelho, 26": "Largo Coronel Baptista Coelho, 26",
        "Largo Coronel Baptista Coelho": "Largo Coronel Baptista Coelho",
        "Terça a sexta": "Tuesday to Friday",
        "Sábado": "Saturday",
        "Domingo e segunda": "Sunday and Monday",
        "Fechado": "Closed",
        "Enviar mensagem →": "Send message →",
        "Acompanha as novidades, os bolos e todas as nossas criações.": "Follow our news, cakes and all our creations.",
        "Bolos & Encantos": "Cakes & Delights",
        "Todos os direitos reservados.": "All rights reserved.",
        "Bolo de aniversário decorado da Preta Maluca": "Decorated birthday cake by Preta Maluca"
    });

    Object.assign(translations.fr, {
        "copyrightRights": "Tous droits réservés.",
        "🚗 Também disponível no Uber Eats!": "🚗 Également disponible sur Uber Eats !",
        "Dos bolos caseiros ao delicioso açaí, temos sempre algo especial para adoçar o teu dia.": "Des gâteaux maison à l’açaï délicieux, nous avons toujours quelque chose de spécial pour égayer votre journée.",
        "UM MUNDO DE SABORES": "UN MONDE DE SAVEURS",
        "Descobre as delícias que preparámos especialmente para ti.": "Découvrez les gourmandises que nous avons préparées spécialement pour vous.",
        "BOLOS": "GÂTEAUX",
        "DOCES": "DOUCEURS",
        "AÇAÍ": "AÇAÏ",
        "SALGADOS": "SNACKS SALÉS",
        "GELADOS": "GLACES",
        "Preços por tamanho": "Prix selon la taille",
        "1,00 € / unidade": "1,00 € / unité",
        "10 por 5,00 €": "10 pour 5,00 €",
        "Consultar menu completo →": "Voir le menu complet →",
        "TUDO O QUE TEMOS PARA TI": "TOUT CE QUE NOUS AVONS POUR VOUS",
        "ESCOLHE A TUA DELÍCIA": "CHOISISSEZ VOTRE GOURMANDISE",
        "O menu completo": "Le menu complet",
        "Consulta os nossos produtos, preços e opções disponíveis.": "Découvrez nos produits, nos prix et les options disponibles.",
        "Bolos preparados com carinho para todas as ocasiões.": "Gâteaux préparés avec soin pour toutes les occasions.",
        "Bolos personalizados — valores sob consulta.": "Gâteaux personnalisés — prix sur demande.",
        "Consultar / Encomendar": "Demander / Commander",
        "Valores sob consulta": "Prix sur demande",
        "Bolos recheados simples": "Gâteaux fourrés simples",
        "Bolo de Brigadeiro": "Gâteau au brigadeiro",
        "Bolos de pote": "Gâteaux en pot",
        "Pequenos momentos de felicidade.": "Petits moments de bonheur.",
        "Cone trufado": "Cône fourré",
        "Copo da felicidade": "Coupe du bonheur",
        "Morango da paixão": "Fraise passion",
        "Apenas na época dos morangos e por encomenda.": "Seulement pendant la saison des fraises et sur commande.",
        "Consultar disponibilidade": "Voir la disponibilité",
        "Mousse Brasileiro — 250 ml": "Mousse brésilienne — 250 ml",
        "Inclui até 4 adicionais, contando com fruta e cobertura. No tamanho de 1000 ml, inclui até 6 adicionais.": "Inclut jusqu’à 4 garnitures, fruit et sauce compris. La taille de 1000 ml inclut jusqu’à 6 garnitures.",
        "Cada adicional acima da quantidade incluída custa 0,50 €. O tamanho de 1000 ml inclui até 6 adicionais; os restantes incluem até 4.": "Chaque garniture au-delà de la quantité incluse coûte 0,50 €. La taille de 1000 ml inclut jusqu’à 6 garnitures ; les autres en incluent jusqu’à 4.",
        "Enviar escolha pelo WhatsApp": "Envoyer votre choix par WhatsApp",
        "Para acompanhar qualquer momento.": "Pour accompagner chaque moment.",
        "Sumo Natural — Especial Verão": "Jus frais — Spécial été",
        "Leite condensado": "Lait concentré",
        "Leite Condensado": "Lait concentré",
        "Pãezinhos de queijo": "Petits pains au fromage",
        "Uma delícia cremosa e refrescante por 3,50 €.": "Une gourmandise crémeuse et rafraîchissante à 3,50 €.",
        "EDIÇÃO ESPECIAL": "ÉDITION SPÉCIALE",
        "Descobre as nossas sobremesas especiais de Natal e torna a tua mesa ainda mais deliciosa.": "Découvrez nos desserts spéciaux de Noël et rendez votre table encore plus gourmande.",
        "Consultar sobremesas →": "Découvrir les desserts →",
        "A NOSSA HISTÓRIA": "NOTRE HISTOIRE",
        "Um Natal ainda mais": "Un Noël encore plus",
        "Vem adoçar o teu dia!": "Venez adoucir votre journée !",
        "Visita-nos ou entra em contacto connosco.": "Rendez-nous visite ou contactez-nous.",
        "ESTAMOS À TUA ESPERA": "NOUS VOUS ATTENDONS",
        "Feito com amor e servido com carinho.": "Fait avec amour et servi avec soin.",
        "Website oficial da PRETA MALUCA": "Site officiel de PRETA MALUCA",
        "Bolos & Encantos": "Gâteaux & Douceurs",
        "Segue as nossas delícias!": "Suivez nos gourmandises!",
        "Todos os direitos reservados. by Grazielly Guimarães": "Tous droits réservés. by Grazielly Guimarães",
        "FEITOS PARA TE CONQUISTAR": "FAITS POUR VOUS CONQUÉRIR",
        "Os favoritos da Preta": "Les favoris de Preta",
        "Algumas das nossas delícias mais especiais.": "Certaines de nos gourmandises les plus spéciales.",
        "Bolos feitos": "Gâteaux faits",
        "com carinho": "avec soin",
        "Ingredientes": "Ingrédients",
        "selecionados": "soigneusement sélectionnés",
        "Sabor brasileiro": "Saveur brésilienne",
        "em Santo Tirso": "à Santo Tirso",
        "Caseiros e de aniversário": "Maison et anniversaire",
        "Brigadeiros e sobremesas": "Brigadeiros et desserts",
        "Taças e combinações deliciosas": "Coupes et combinaisons délicieuses",
        "Café, cappuccino e muito mais": "Café, cappuccino et bien plus",
        "Pequenas delícias salgadas": "Petites gourmandises salées",
        "Especial": "Spécial",
        "Bolos personalizados para tornar cada celebração inesquecível.": "Gâteaux personnalisés pour rendre chaque célébration inoubliable.",
        "Sob consulta": "Sur demande",
        "Encomendar →": "Commander →",
        "Camadas deliciosas de bolo e recheio para adoçar qualquer momento.": "Couches délicieuses de gâteau et garniture pour adoucir chaque moment.",
        "Os tradicionais docinhos brasileiros, feitos com muito carinho.": "Les douceurs brésiliennes traditionnelles, préparées avec soin.",
        "Escolhe o tamanho, as frutas e os teus adicionais favoritos.": "Choisissez la taille, les fruits et vos garnitures préférées.",
        "Açaí personalizado": "Açaï personnalisé",
        "Dez pãezinhos de queijo, perfeitos para acompanhar o teu café.": "Dix petits pains au fromage, parfaits avec votre café.",
        "10 por 5,00 €": "10 pour 5,00 €",
        "Uma delícia gourmet cremosa e refrescante para qualquer momento.": "Une gourmandise crémeuse et rafraîchissante pour chaque moment.",
        "O nosso menu": "Notre menu",
        "Consulta as nossas opções e escolhe a tua próxima delícia.": "Découvrez nos options et choisissez votre prochaine gourmandise.",
        "Bolos caseiros, recheados e de aniversário.": "Gâteaux maison, fourrés et d'anniversaire.",
        "Brigadeiros, mousse, bolos de pote e muito mais.": "Brigadeiros, mousse, gâteaux en pot et bien plus.",
        "Vários tamanhos, frutas e adicionais.": "Plusieurs tailles, fruits et garnitures.",
        "Café, cappuccino, milkshake e outras bebidas.": "Café, cappuccino, milkshake et autres boissons.",
        "Pequenos momentos de felicidade.": "Petits moments de bonheur.",
        "Camadas de bolo e recheio.": "Couches de gâteau et garniture.",
        "Docinhos brasileiros.": "Douceurs brésiliennes.",
        "Cone trufado": "Cône fourré",
        "Disponível apenas por encomenda.": "Disponible uniquement sur commande.",
        "Copo da felicidade": "Coupe du bonheur",
        "Morango da paixão": "Fraise passion",
        "Apenas na época dos morangos e por encomenda.": "Seulement pendant la saison des fraises et sur commande.",
        "Consultar disponibilidade": "Voir la disponibilité",
        "Mousse Brasileiro — 250 ml": "Mousse brésilienne — 250 ml",
        "Sobremesa cremosa.": "Dessert crémeux.",
        "Personaliza o teu copo ou escolhe a opção em garrafa.": "Personnalisez votre coupe ou choisissez le format en bouteille.",
        "Formato garrafa.": "Format bouteille.",
        "Monta o teu açaí personalizado": "Composez votre açaï personnalisé",
        "Escolhe o tamanho e os teus adicionais favoritos.": "Choisissez la taille et vos garnitures préférées.",
        "1. Escolhe o tamanho": "1. Choisissez la taille",
        "Coberturas": "Garnitures",
        "Secos": "Garnitures sèches",
        "Paçoca": "Pâte d'arachide",
        "Pintarolas": "Bonbons colorés",
        "Coco Ralado": "Noix de coco râpée",
        "Escamas de chocolate ao leite": "Écailles de chocolat au lait",
        "Morango (dependendo da época)": "Fraise (selon la saison)",
        "Adicionais selecionados": "Garnitures sélectionnées",
        "Disponível somente no inverno.": "Disponible uniquement en hiver.",
        "Especial de verão.": "Spécial été.",
        "Sabores: morango, chocolate ou baunilha. Escolhe uma cobertura.": "Saveurs : fraise, chocolat ou vanille. Choisissez une garniture.",
        "Opções salgadas para qualquer hora.": "Options salées à toute heure.",
        "10 unidades.": "10 unités.",
        "Gelados": "Glaces",
        "Uma opção cremosa e refrescante.": "Une option crémeuse et rafraîchissante.",
        "Um Natal ainda mais": "Un Noël encore plus",
        "docinho!": "gourmand !",
        "Mais do que doces,": "Plus que des douceurs,",
        "momentos especiais.": "des moments spéciaux.",
        "A PRETA MALUCA nasceu da paixão por criar": "PRETA MALUCA est née de la passion de créer",
        "momentos felizes através dos sabores.": "des moments heureux à travers les saveurs.",
        "Aqui encontras o carinho da doçaria brasileira,": "Ici, vous trouverez toute la tendresse des douceurs brésiliennes,",
        "bolos preparados com dedicação e delícias": "des gâteaux préparés avec soin et des gourmandises",
        "para partilhar com quem mais gostas.": "à partager avec ceux que vous aimez.",
        "Cada encomenda é especial e cada cliente": "Chaque commande est spéciale et chaque client",
        "faz parte da nossa história.": "fait partie de notre histoire.",
        "Largo Coronel Baptista Coelho": "Largo Coronel Baptista Coelho",
        "Terça a sexta": "Du mardi au vendredi",
        "Sábado": "Samedi",
        "Domingo e segunda": "Dimanche et lundi",
        "Fechado": "Fermé",
        "Enviar mensagem →": "Envoyer un message →",
        "Acompanha as novidades, os bolos e todas as nossas criações.": "Suivez nos nouveautés, nos gâteaux et toutes nos créations.",
        "Bolos & Encantos": "Gâteaux & Douceurs",
        "Todos os direitos reservados.": "Tous droits réservés.",
        "Bolo de aniversário decorado da Preta Maluca": "Gâteau d'anniversaire décoré de Preta Maluca"
    });

    Object.assign(translations.es, {
        "copyrightRights": "Todos los derechos reservados.",
        "🚗 Também disponível no Uber Eats!": "🚗 También disponible en Uber Eats",
        "Dos bolos caseiros ao delicioso açaí, temos sempre algo especial para adoçar o teu dia.": "De las tartas caseras al delicioso açaí, siempre tenemos algo especial para endulzar tu día.",
        "UM MUNDO DE SABORES": "UN MUNDO DE SABORES",
        "Descobre as delícias que preparámos especialmente para ti.": "Descubre las delicias que hemos preparado especialmente para ti.",
        "BOLOS": "TARTAS",
        "DOCES": "DULCES",
        "AÇAÍ": "AÇAÍ",
        "SALGADOS": "SALADOS",
        "GELADOS": "HELADOS",
        "Preços por tamanho": "Precios por tamaño",
        "1,00 € / unidade": "1,00 € / unidad",
        "10 por 5,00 €": "10 por 5,00 €",
        "Consultar menu completo →": "Consultar menú completo →",
        "TUDO O QUE TEMOS PARA TI": "TODO LO QUE TENEMOS PARA TI",
        "ESCOLHE A TUA DELÍCIA": "ELIGE TU DELICIA",
        "O menu completo": "El menú completo",
        "Consulta os nossos produtos, preços e opções disponíveis.": "Consulta nuestros productos, precios y opciones disponibles.",
        "Bolos preparados com carinho para todas as ocasiões.": "Tartas preparadas con cariño para todas las ocasiones.",
        "Bolos personalizados — valores sob consulta.": "Tartas personalizadas — precios bajo consulta.",
        "Consultar / Encomendar": "Consultar / Pedir",
        "Valores sob consulta": "Precios bajo consulta",
        "Bolos recheados simples": "Tartas rellenas sencillas",
        "Bolo de Brigadeiro": "Tarta de brigadeiro",
        "Bolos de pote": "Tartas en vaso",
        "Pequenos momentos de felicidade.": "Pequeños momentos de felicidad.",
        "Cone trufado": "Cono relleno",
        "Copo da felicidade": "Vaso de la felicidad",
        "Morango da paixão": "Fresa de la pasión",
        "Apenas na época dos morangos e por encomenda.": "Solo en temporada de fresas y por encargo.",
        "Consultar disponibilidade": "Consultar disponibilidad",
        "Mousse Brasileiro — 250 ml": "Mousse brasileña — 250 ml",
        "Inclui até 4 adicionais, contando com fruta e cobertura. No tamanho de 1000 ml, inclui até 6 adicionais.": "Incluye hasta 4 ingredientes, contando fruta y cobertura. El tamaño de 1000 ml incluye hasta 6 ingredientes.",
        "Cada adicional acima da quantidade incluída custa 0,50 €. O tamanho de 1000 ml inclui até 6 adicionais; os restantes incluem até 4.": "Cada ingrediente adicional a la cantidad incluida cuesta 0,50 €. El tamaño de 1000 ml incluye hasta 6 ingredientes; los demás incluyen hasta 4.",
        "Enviar escolha pelo WhatsApp": "Enviar elección por WhatsApp",
        "Para acompanhar qualquer momento.": "Para acompañar cualquier momento.",
        "Sumo Natural — Especial Verão": "Zumo natural — Especial verano",
        "Leite condensado": "Leche condensada",
        "Leite Condensado": "Leche condensada",
        "Pãezinhos de queijo": "Panecillos de queso",
        "Uma delícia cremosa e refrescante por 3,50 €.": "Una delicia cremosa y refrescante por 3,50 €.",
        "EDIÇÃO ESPECIAL": "EDICIÓN ESPECIAL",
        "Descobre as nossas sobremesas especiais de Natal e torna a tua mesa ainda mais deliciosa.": "Descubre nuestros postres especiales de Navidad y haz tu mesa aún más deliciosa.",
        "Consultar sobremesas →": "Consultar postres →",
        "A NOSSA HISTÓRIA": "NUESTRA HISTORIA",
        "Um Natal ainda mais": "Una Navidad aún más",
        "Vem adoçar o teu dia!": "¡Ven a endulzar tu día!",
        "Visita-nos ou entra em contacto connosco.": "Visítanos o ponte en contacto con nosotros.",
        "ESTAMOS À TUA ESPERA": "TE ESTAMOS ESPERANDO",
        "Feito com amor e servido com carinho.": "Hecho con amor y servido con cariño.",
        "Website oficial da PRETA MALUCA": "Web oficial de PRETA MALUCA",
        "Bolos & Encantos": "Tartas y Dulces",
        "Segue as nossas delícias!": "¡Sigue nuestras delicias!",
        "Todos os direitos reservados. by Grazielly Guimarães": "Todos los derechos reservados. by Grazielly Guimarães",
        "FEITOS PARA TE CONQUISTAR": "HECHOS PARA CONQUISTARTE",
        "Os favoritos da Preta": "Los favoritos de Preta",
        "Algumas das nossas delícias mais especiais.": "Algunas de nuestras delicias más especiales.",
        "Bolos feitos": "Tartas hechas",
        "com carinho": "con cariño",
        "Ingredientes": "Ingredientes",
        "selecionados": "seleccionados",
        "Sabor brasileiro": "Sabor brasileño",
        "em Santo Tirso": "en Santo Tirso",
        "Caseiros e de aniversário": "Caseras y de cumpleaños",
        "Brigadeiros e sobremesas": "Brigadeiros y postres",
        "Taças e combinações deliciosas": "Vasos y combinaciones deliciosas",
        "Café, cappuccino e muito mais": "Café, capuchino y mucho más",
        "Pequenas delícias salgadas": "Pequeñas delicias saladas",
        "Especial": "Especial",
        "Bolos personalizados para tornar cada celebração inesquecível.": "Tartas personalizadas para hacer cada celebración inolvidable.",
        "Sob consulta": "Bajo consulta",
        "Encomendar →": "Pedir →",
        "Camadas deliciosas de bolo e recheio para adoçar qualquer momento.": "Deliciosas capas de tarta y relleno para endulzar cualquier momento.",
        "Os tradicionais docinhos brasileiros, feitos com muito carinho.": "Los tradicionales dulces brasileños, hechos con mucho cariño.",
        "Escolhe o tamanho, as frutas e os teus adicionais favoritos.": "Elige el tamaño, las frutas y tus ingredientes favoritos.",
        "Açaí personalizado": "Açaí personalizado",
        "Dez pãezinhos de queijo, perfeitos para acompanhar o teu café.": "Diez panecillos de queso, perfectos para acompañar tu café.",
        "10 por 5,00 €": "10 por 5,00 €",
        "Uma delícia gourmet cremosa e refrescante para qualquer momento.": "Una delicia gourmet cremosa y refrescante para cualquier momento.",
        "O nosso menu": "Nuestro menú",
        "Consulta as nossas opções e escolhe a tua próxima delícia.": "Consulta nuestras opciones y elige tu próxima delicia.",
        "Bolos caseiros, recheados e de aniversário.": "Tartas caseras, rellenas y de cumpleaños.",
        "Brigadeiros, mousse, bolos de pote e muito mais.": "Brigadeiros, mousse, tartas en vaso y mucho más.",
        "Vários tamanhos, frutas e adicionais.": "Varios tamaños, frutas e ingredientes.",
        "Café, cappuccino, milkshake e outras bebidas.": "Café, capuchino, batido y otras bebidas.",
        "Pequenos momentos de felicidade.": "Pequeños momentos de felicidad.",
        "Camadas de bolo e recheio.": "Capas de tarta y relleno.",
        "Docinhos brasileiros.": "Dulces brasileños.",
        "Cone trufado": "Cono relleno",
        "Disponível apenas por encomenda.": "Disponible solo por encargo.",
        "Copo da felicidade": "Vaso de la felicidad",
        "Morango da paixão": "Fresa de la pasión",
        "Apenas na época dos morangos e por encomenda.": "Solo en temporada de fresas y por encargo.",
        "Consultar disponibilidade": "Consultar disponibilidad",
        "Mousse Brasileiro — 250 ml": "Mousse brasileña — 250 ml",
        "Sobremesa cremosa.": "Postre cremoso.",
        "Personaliza o teu copo ou escolhe a opção em garrafa.": "Personaliza tu vaso o elige la opción en botella.",
        "Formato garrafa.": "Formato botella.",
        "Monta o teu açaí personalizado": "Prepara tu açaí personalizado",
        "Escolhe o tamanho e os teus adicionais favoritos.": "Elige el tamaño y tus ingredientes favoritos.",
        "1. Escolhe o tamanho": "1. Elige el tamaño",
        "Coberturas": "Coberturas",
        "Secos": "Ingredientes secos",
        "Paçoca": "Maní caramelizado",
        "Pintarolas": "Grageas",
        "Coco Ralado": "Coco rallado",
        "Escamas de chocolate ao leite": "Láminas de chocolate con leche",
        "Morango (dependendo da época)": "Fresa (según la temporada)",
        "Adicionais selecionados": "Ingredientes seleccionados",
        "Disponível somente no inverno.": "Disponible solo en invierno.",
        "Especial de verão.": "Especial de verano.",
        "Sabores: morango, chocolate ou baunilha. Escolhe uma cobertura.": "Sabores: fresa, chocolate o vainilla. Elige una cobertura.",
        "Opções salgadas para qualquer hora.": "Opciones saladas para cualquier hora.",
        "10 unidades.": "10 unidades.",
        "Gelados": "Helados",
        "Uma opção cremosa e refrescante.": "Una opción cremosa y refrescante.",
        "Um Natal ainda mais": "Una Navidad aún más",
        "docinho!": "dulce!",
        "Mais do que doces,": "Más que dulces,",
        "momentos especiais.": "momentos especiales.",
        "A PRETA MALUCA nasceu da paixão por criar": "PRETA MALUCA nació de la pasión por crear",
        "momentos felizes através dos sabores.": "momentos felices a través de los sabores.",
        "Aqui encontras o carinho da doçaria brasileira,": "Aquí encontrarás el cariño de la repostería brasileña,",
        "bolos preparados com dedicação e delícias": "tartas preparadas con dedicación y delicias",
        "para partilhar com quem mais gostas.": "para compartir con quienes más quieres.",
        "Cada encomenda é especial e cada cliente": "Cada pedido es especial y cada cliente",
        "faz parte da nossa história.": "forma parte de nuestra historia.",
        "Largo Coronel Baptista Coelho": "Largo Coronel Baptista Coelho",
        "Terça a sexta": "De martes a viernes",
        "Sábado": "Sábado",
        "Domingo e segunda": "Domingo y lunes",
        "Fechado": "Cerrado",
        "Enviar mensagem →": "Enviar mensaje →",
        "Acompanha as novidades, os bolos e todas as nossas criações.": "Sigue las novedades, las tartas y todas nuestras creaciones.",
        "Bolos & Encantos": "Tartas y Dulces",
        "Todos os direitos reservados.": "Todos los derechos reservados.",
        "Bolo de aniversário decorado da Preta Maluca": "Tarta de cumpleaños decorada de Preta Maluca"
    });


    /* =====================================
       10. SISTEMA DE TRADUÇÃO
    ====================================== */

    const originalTextNodes = new WeakMap();
    const originalAttributes = new WeakMap();

    const globalTextTranslations = {
        en: {
            "Visita-nos": "Visit us",
            "Vem adoçar o teu dia": "Come sweeten your day",
            "Tosta Mista": "Ham and cheese toastie",
            "Crepioca": "Crepioca",
            "pãezinhos de queijo": "cheese rolls",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Ham and cheese toastie, crepioca and cheese rolls.",
            "Uma delícia cremosa e refrescante por 3,50 €.": "A creamy and refreshing treat for 3.50 €.",
            "Inclui até 4 adicionais": "Includes up to 4 toppings",
            "contando com fruta e cobertura": "including fruit and sauce",
            "No tamanho de 1000 ml": "The 1000 ml size",
            "inclui até 6 adicionais": "includes up to 6 toppings",
            "Cada adicional acima da quantidade incluída custa": "Each topping above the included quantity costs",
            "os restantes incluem até 4": "the others include up to 4",
            "Consultar sobremesas": "Explore desserts",
            "Website oficial da PRETA MALUCA": "Official PRETA MALUCA website",
            "Feito com amor e servido com carinho": "Made with love and served with care"
        },
        fr: {
            "Visita-nos": "Nous rendre visite",
            "Vem adoçar o teu dia": "Venez adoucir votre journée",
            "Tosta Mista": "Croque-monsieur",
            "Crepioca": "Crepioca",
            "pãezinhos de queijo": "petits pains au fromage",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Croque-monsieur, crepioca et petits pains au fromage.",
            "Uma delícia cremosa e refrescante por 3,50 €.": "Une gourmandise crémeuse et rafraîchissante à 3,50 €.",
            "Inclui até 4 adicionais": "Inclut jusqu’à 4 garnitures",
            "contando com fruta e cobertura": "fruit et sauce compris",
            "No tamanho de 1000 ml": "La taille de 1000 ml",
            "inclui até 6 adicionais": "inclut jusqu’à 6 garnitures",
            "Cada adicional acima da quantidade incluída custa": "Chaque garniture au-delà de la quantité incluse coûte",
            "os restantes incluem até 4": "les autres en incluent jusqu’à 4",
            "Consultar sobremesas": "Découvrir les desserts",
            "Website oficial da PRETA MALUCA": "Site officiel de PRETA MALUCA",
            "Feito com amor e servido com carinho": "Fait avec amour et servi avec soin"
        },
        es: {
            "Visita-nos": "Visítanos",
            "Vem adoçar o teu dia": "Ven a endulzar tu día",
            "Tosta Mista": "Sándwich mixto",
            "Crepioca": "Crepioca",
            "pãezinhos de queijo": "panecillos de queso",
            "Tosta Mista, Crepioca e pãezinhos de queijo.": "Sándwich mixto, crepioca y panecillos de queso.",
            "Uma delícia cremosa e refrescante por 3,50 €.": "Una delicia cremosa y refrescante por 3,50 €.",
            "Inclui até 4 adicionais": "Incluye hasta 4 ingredientes",
            "contando com fruta e cobertura": "contando fruta y cobertura",
            "No tamanho de 1000 ml": "El tamaño de 1000 ml",
            "inclui até 6 adicionais": "incluye hasta 6 ingredientes",
            "Cada adicional acima da quantidade incluída custa": "Cada ingrediente adicional a la cantidad incluida cuesta",
            "os restantes incluem até 4": "los demás incluyen hasta 4",
            "Consultar sobremesas": "Consultar postres",
            "Website oficial da PRETA MALUCA": "Web oficial de PRETA MALUCA",
            "Feito com amor e servido com carinho": "Hecho con amor y servido con cariño"
        }
    };

    function translatePage(language) {

        currentLanguage = language;
        const dictionary = translations[language] || {};

        document.querySelectorAll("[alt], [aria-label], [title], [placeholder]").forEach(element => {
            if (!originalAttributes.has(element)) {
                originalAttributes.set(element, {
                    alt: element.getAttribute("alt"),
                    ariaLabel: element.getAttribute("aria-label"),
                    title: element.getAttribute("title"),
                    placeholder: element.getAttribute("placeholder")
                });
            }

            const original = originalAttributes.get(element);

            ["alt", "aria-label", "title", "placeholder"].forEach(attribute => {
                const originalValue = attribute === "alt"
                    ? original.alt
                    : attribute === "aria-label"
                        ? original.ariaLabel
                        : attribute === "title"
                            ? original.title
                            : original.placeholder;

                if (!originalValue) {
                    return;
                }

                const translated = dictionary[originalValue]
                    || (language === "pt" ? originalValue : originalValue);

                element.setAttribute(attribute, translated);
            });
        });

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
            let translated = dictionary[normalized] || dictionary[trimmed];

            if (!translated) {
                translated = normalized;
                const entries = Object.entries(dictionary)
                    .filter(([source]) => source.length > 2)
                    .sort((a, b) => b[0].length - a[0].length);

                entries.forEach(([source, replacement]) => {
                    translated = translated.split(source).join(replacement);
                });
            }

            if (language !== "pt") {
                const globalDictionary =
                    globalTextTranslations[language] || {};
                const globalEntries = Object.entries(globalDictionary)
                    .sort((a, b) => b[0].length - a[0].length);

                globalEntries.forEach(([source, replacement]) => {
                    translated = translated.split(source).join(replacement);
                });
            }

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
