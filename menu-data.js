/**
 * Datos centralizados de "El Bajón de los Tíos" Food Truck
 * Modifica aquí la información del negocio, promociones o productos
 * para que se actualicen automáticamente en el menú.
 */
const FOOD_TRUCK_DATA = {
  business: {
    name: "El Bajón de los Tíos",
    titlePrefix: "El Bajón",
    titleSuffix: "de los Tíos",
    tagline: "El auténtico sabor callejero de nuestro Food Truck. Especialidad en Churrascos, Ass, Completos y Papas Fritas recién hechas.",
    logoUrl: "logo.jpg",
    address: "Paula Jaraquema 8125",
    phoneDisplay: "+56 9 4226 2527",
    phoneWhatsapp: "56942262527",
    paymentMethods: "Efectivo, Transferencia electrónica y Tarjetas.",
    modality: "Compra presencial en Food Truck y retiro en local.",
    footerClaim: "¡El mejor sabor para calmar tu bajón!"
  },

  specialty: {
    id: "especialidad-los-tios",
    badge: "Especialidad de la Casa · Tamaño XL",
    name: "Churrasco Los Tíos",
    description: "Mezcla XL de Churrasco de vacuno con lomito de cerdo (Sándwich italiano) · Con doble carne de vacuno o extra lomito.",
    highlights: ["Doble carne", "Vacuno + Lomito", "Sándwich italiano"],
    price: 7000
  },

  promotions: [
    {
      id: "promo-1",
      name: "Promo 1",
      description: "2 Completos + Bebida en lata",
      price: 6500
    },
    {
      id: "promo-2",
      name: "Promo 2",
      description: "2 Churrascos + Bebida en lata",
      price: 11000
    }
  ],

  categories: [
    {
      id: "churrascos",
      name: "Churrascos o Lomitos",
      shortName: "Churrascos / Lomitos",
      subtitle: "Elige tu base y agrega tus variedades favoritas",
      variants: ["Churrasco", "Lomito"],
      icon: "fas fa-hamburger",
      items: [
        {
          name: "Barros Luco",
          price: 5500,
          description: "Abundante queso fundido"
        },
        {
          name: "Completo",
          price: 5500,
          description: "Chucrut, americana, tomate, mayonesa"
        },
        {
          name: "Italiano",
          price: 5500,
          description: "Tomate, palta, mayonesa"
        },
        {
          name: "Dinámico",
          price: 6000,
          description: "Chucrut, americana, palta, tomate, mayonesa"
        },
        {
          name: "Chacarero",
          price: 6000,
          description: "Tomate, poroto verde, ají, mayonesa"
        }
      ]
    },
    {
      id: "ass",
      name: "Ass",
      icon: "fas fa-bread-slice",
      items: [
        {
          name: "Completo",
          price: 3600,
          description: "Chucrut, americana, tomate, mayonesa"
        },
        {
          name: "Italiano",
          price: 3800,
          description: "Tomate, palta, mayonesa"
        },
        {
          name: "Dinámico",
          price: 4000,
          description: "Chucrut, americana, palta, tomate, mayonesa"
        }
      ]
    },
    {
      id: "vienesas",
      name: "Vienesas",
      icon: "fas fa-hotdog",
      items: [
        {
          name: "Completo",
          price: 2600,
          description: "Chucrut, americana, tomate, mayonesa"
        },
        {
          name: "Italiano",
          price: 2800,
          description: "Tomate, palta, mayonesa"
        },
        {
          name: "Dinámico",
          price: 3000,
          description: "Chucrut, americana, palta, tomate, mayonesa"
        }
      ]
    },
    {
      id: "papas",
      name: "Papas Fritas",
      icon: "fas fa-box",
      items: [
        {
          name: "Pequeña",
          price: 2000,
          description: "Crujientes, recién fritas y doradas"
        },
        {
          name: "Mediana",
          price: 3000,
          description: "Porción ideal para acompañar tu sándwich"
        },
        {
          name: "Grande",
          price: 4000,
          description: "Porción generosa para compartir"
        }
      ]
    },
    {
      id: "salchipapas",
      name: "Salchipapas",
      icon: "fas fa-cubes",
      items: [
        {
          name: "Pequeña",
          price: 3500,
          description: "Papas fritas con vienesas en rodajas"
        },
        {
          name: "Mediana",
          price: 4500,
          description: "La combinación clásica para matar el bajón"
        },
        {
          name: "Grande",
          price: 5500,
          description: "Bandeja familiar cargada de sabor"
        }
      ]
    },
    {
      id: "papa-carne",
      name: "Papa Carne",
      icon: "fas fa-drumstick-bite",
      items: [
        {
          name: "Pequeña",
          price: 4000,
          description: "Papas fritas con tierna carne sazonada"
        },
        {
          name: "Mediana",
          price: 5000,
          description: "Contundente porción de papas y carne caliente"
        },
        {
          name: "Grande",
          price: 6000,
          description: "La reina de la casa para los bajoneros de verdad"
        }
      ]
    },
    {
      id: "otros-frituras",
      name: "Otros y Frituras",
      shortName: "Otros y Frituras",
      icon: "fas fa-cookie-bite",
      isFullWidth: true,
      items: [
        {
          name: "Sopaipillas",
          price: 400,
          unitSuffix: "c/u",
          description: "Crujientes sopaipillas tradicionales"
        },
        {
          name: "Empanada Frita de Carne Mechada",
          price: 3000,
          description: "Frita al momento con jugosa carne mechada"
        },
        {
          name: "Empanada Frita de Queso",
          price: 2500,
          description: "Rellena de queso caliente derretido"
        },
        {
          name: "Nuggets",
          price: 2500,
          unitSuffix: "10 unidades",
          description: "Crujientes nuggets dorados al momento"
        },
        {
          name: "Arrollado Primavera",
          price: 3000,
          unitSuffix: "8 unidades",
          description: "Crujientes arrollados primavera recién fritos"
        },
        {
          name: "Consomé",
          price: 1500,
          description: "Reconfortante caldo casero bien caliente"
        }
      ]
    }
  ]
};
