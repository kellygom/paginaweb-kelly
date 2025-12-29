export const products = [
  // === CALZADO DE CABALLERO ===
  
  // Caballero - Deportivos
  {
  id: 1,
  name: "Jordan Cadence",
  brand: "Jordan",
  price: 95000,
  originalPrice: 349.99,
  category: "caballero-deportivos",
  gender: "caballero",
  sizes: [38, 39, 40, 41, 42, 43],
  colors: [
    { 
      name: "Blanco Rojo", 
      value: "#FFFFFF",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordanblancorojo.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordannegrod3.jpg",
         process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan6.jpg",
      ]
    },
    { 
      name: "Negro Dorado", 
      value: "#000000",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordannegrod3.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordanblancorojo.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan.jpg"
        
      ]
    },
    { 
      name: "Negro Rojo", 
      value: "#000000",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan6.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordanblancorojo.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan4.jpg"
      ]
    },
    { 
      name: "Negro Beige", 
      value: "#000000",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan5.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan7.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan4.jpg"
      ]
    },
    { 
      name: "Blanco Naranja", 
      value: "#FFFFFF",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan4.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan7.jpg"
      ]
    },
    { 
      name: "Gris", 
      value: "#6B7280",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan7.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan6.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordannegrod3.jpg",
      ]
    },
    { 
      name: "Rojo", 
      value: "#DC2626",
      images: [
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan4.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan6.jpg",
        process.env.PUBLIC_URL + "/images/productos/jordan-cadence/jordan5.jpg"
      ]
    }
  ],
  description: "Zapatillas deportivas Jordan con tecnología de amortiguación avanzada.",
  features: ["Amortiguación Air", "Suela de goma", "Material transpirable"]
},
  {
    id: 2,
    name: "Adidas Run",
    brand: "Adidas",
    price: 95000,
    originalPrice: 299.99,
    category: "caballero-deportivos",
    gender: "caballero",
    sizes: [38,39, 40, 41, 42, 43],
    colors: [
      { 
        name: "Gris", 
        value: "#98999bff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse2.jpg",
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse3.jpg"
        ]
      },
      { 
        name: "Negro", 
        value: "#000000",
        images: [
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse1.jpg",
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse4.jpg"
        ]
      },
      { 
        name: "Negro Blanco", 
        value: "#000000",
        images: [
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse4.jpg",
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse3.jpg",
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse2.jpg"
        ]
      },
      { 
        name: "Blanco", 
        value: "#ffffffff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse3.jpg",
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse2.jpg",
          process.env.PUBLIC_URL + "/images/productos/adidas-run/bounse1.jpg"
        ]
      }
    ],
    description: "Zapatillas ideales para running con máximo confort.",
    features: ["Boost™", "Torsion System", "Primeknit"]
  },
  {
    id: 3,
    name: "Bota Under Armour",
    brand: "Under",
    price: 95000,
    originalPrice: 249.99,
    category: "caballero-deportivos",
    gender: "caballero",
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      { 
        name: "Negro", 
        value: "#000000",
        images: [
          process.env.PUBLIC_URL + "/images/productos/under/negroblanco.jpg",
          process.env.PUBLIC_URL + "/images/productos/under/negrorojo.jpg",
        ]
      },
      { 
        name: "Azul Verde", 
        value: "#05045eff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/under/azulverde.jpg",
          process.env.PUBLIC_URL + "/images/productos/under/negroblanco.jpg"
        ]
      },
      { 
        name: "Negro Morado", 
        value: "#9112dbff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/under/negromorado.jpg",
          process.env.PUBLIC_URL + "/images/productos/under/negroblanco.jpg"
        ]
      },
      { 
        name: "Negro Rojo", 
        value: "#e6280fff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/under/negrorojo.jpg",
          process.env.PUBLIC_URL + "/images/productos/under/negroblanco.jpg"
        ]
      },
      { 
        name: "Azul Rojo", 
        value: "#1a4cd4ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/under/azulrojo.jpg",
        ]
      }
    ],
    description: "Mocasines clásicos para looks formales y casuales.",
    features: ["Piel suave", "Suela de goma", "Hazlo a mano"]
  },

  // Caballero - Casuales
  {
    id: 4,
    name: "Armani Exchange",
    brand: "Armani",
    price: 95000,
    originalPrice: 219.99,
    category: "caballero-casuales",
    gender: "caballero",
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      { 
        name: "Negro", 
        value: "#050505ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/armani/armani1.jpg",
          process.env.PUBLIC_URL + "/images/productos/armani/armani3.jpg"
        ]
      },
      { 
        name: "Negro Rojo", 
        value: "#000000",
        images: [
          process.env.PUBLIC_URL + "/images/productos/armani/armani2.jpg",
          process.env.PUBLIC_URL + "/images/productos/armani/armani4.jpg"
        ]
      },
      { 
        name: "Blanco", 
        value: "#ffffffff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/armani/armani3.jpg",
          process.env.PUBLIC_URL + "/images/productos/armani/armani1.jpg"
        ]
      },
      { 
        name: "Blanco Rojo", 
        value: "#ffffffff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/armani/armani4.jpg",
          process.env.PUBLIC_URL + "/images/productos/armani/armani2.jpg"
        ]
      }
    ],
    description: "Zapatos casuales elegantes en cuero genuino.",
    features: ["Cuero genuino", "Forro suave", "Suela flexible"]
  },
  

  // === CALZADO DE DAMA ===
  
  // Dama - Tacones
  {
    id: 5,
    name: "Tacón Aguja Elegante",
    brand: "Steve Madden",
    price: 159.99,
    originalPrice: 199.99,
    category: "dama-tacones",
    gender: "dama",
    sizes: [35, 36, 37, 38],
    colors: [
      { 
        name: "Negro", 
        value: "#000000",
        images: [
          "https://placehold.co/400x400/000000/FFFFFF?text=Tacón+Negro"
        ]
      },
      { 
        name: "Rojo", 
        value: "#DC2626",
        images: [
          "https://placehold.co/400x400/DC2626/FFFFFF?text=Tacón+Rojo"
        ]
      },
      { 
        name: "Nude", 
        value: "#FED7AA",
        images: [
          "https://placehold.co/400x400/FED7AA/000000?text=Tacón+Nude"
        ]
      }
    ],
    description: "Tacones elegantes para ocasiones especiales.",
    features: ["Tacón de 10cm", "Puntera fina", "Forro acolchado"]
  },
  {
    id: 6,
    name: "Tacón Block Comfort",
    brand: "Naturalizer",
    price: 139.99,
    originalPrice: 179.99,
    category: "dama-tacones",
    gender: "dama",
    sizes: [35, 36, 37, 38, 39],
    colors: [
      { 
        name: "Beige", 
        value: "#FEF3C7",
        images: [
          "https://placehold.co/400x400/FEF3C7/000000?text=Tacón+Beige"
        ]
      },
      { 
        name: "Blanco", 
        value: "#FFFFFF",
        images: [
          "https://placehold.co/400x400/FFFFFF/000000?text=Tacón+Blanco"
        ]
      },
      { 
        name: "Azul Claro", 
        value: "#93C5FD",
        images: [
          "https://placehold.co/400x400/93C5FD/000000?text=Tacón+Azul"
        ]
      }
    ],
    description: "Tacones cómodos con base ancha para mayor estabilidad.",
    features: ["Tacón block", "Plataforma", "Material suave"]
  },

  // Dama - Sandalias
  {
    id: 7,
    name: "Sandalias Tiras Finas",
    brand: "Sam Edelman",
    price: 89.99,
    originalPrice: 119.99,
    category: "dama-sandalias",
    gender: "dama",
    sizes: [35, 36, 37, 38],
    colors: [
      { 
        name: "Dorado", 
        value: "#FBBF24",
        images: [
          "https://placehold.co/400x400/FBBF24/000000?text=Sandalias+Dorado"
        ]
      },
      { 
        name: "Plateado", 
        value: "#E5E7EB",
        images: [
          "https://placehold.co/400x400/E5E7EB/000000?text=Sandalias+Plateado"
        ]
      },
      { 
        name: "Negro", 
        value: "#000000",
        images: [
          "https://placehold.co/400x400/000000/FFFFFF?text=Sandalias+Negro"
        ]
      }
    ],
    description: "Sandalias elegantes con tiras finas para el verano.",
    features: ["Tiras ajustables", "Suela flexible", "Estilo minimalista"]
  },
  {
    id: 8,
    name: "Sandalias Plataforma",
    brand: "Dr. Scholl's",
    price: 79.99,
    originalPrice: 99.99,
    category: "dama-sandalias",
    gender: "dama",
    sizes: [36, 37, 38, 39],
    colors: [
      { 
        name: "Blanco", 
        value: "#FFFFFF",
        images: [
          "https://placehold.co/400x400/FFFFFF/000000?text=Sandalias+Blanco"
        ]
      },
      { 
        name: "Rosa", 
        value: "#EC4899",
        images: [
          "https://placehold.co/400x400/EC4899/FFFFFF?text=Sandalias+Rosa"
        ]
      },
      { 
        name: "Marrón", 
        value: "#92400E",
        images: [
          "https://placehold.co/400x400/92400E/FFFFFF?text=Sandalias+Marrón"
        ]
      }
    ],
    description: "Sandalias cómodas con plataforma para el día a día.",
    features: ["Plataforma", "Acolchado extra", "Suela antideslizante"]
  },

  // Dama - Deportivos
  {
    id: 9,
    name: "Running Mujer",
    brand: "Nike",
    price: 229.99,
    originalPrice: 279.99,
    category: "dama-deportivos",
    gender: "dama",
    sizes: [35, 36, 37, 38, 39],
    colors: [
      { 
        name: "Rosa", 
        value: "#EC4899",
        images: [
          "https://placehold.co/400x400/EC4899/FFFFFF?text=Running+Rosa"
        ]
      },
      { 
        name: "Blanco", 
        value: "#FFFFFF",
        images: [
          "https://placehold.co/400x400/FFFFFF/000000?text=Running+Blanco"
        ]
      },
      { 
        name: "Morado", 
        value: "#8B5CF6",
        images: [
          "https://placehold.co/400x400/8B5CF6/FFFFFF?text=Running+Morado"
        ]
      }
    ],
    description: "Zapatillas deportivas diseñadas específicamente para mujer.",
    features: ["Tecnología Air", "Amortiguación reactiva", "Transpirable"]
  },
  {
    id: 10,
    name: "Training Flex",
    brand: "Reebok",
    price: 199.99,
    originalPrice: 239.99,
    category: "dama-deportivos",
    gender: "dama",
    sizes: [36, 37, 38, 39],
    colors: [
      { 
        name: "Morado", 
        value: "#8B5CF6",
        images: [
          "https://placehold.co/400x400/8B5CF6/FFFFFF?text=Training+Morado"
        ]
      },
      { 
        name: "Negro", 
        value: "#000000",
        images: [
          "https://placehold.co/400x400/000000/FFFFFF?text=Training+Negro"
        ]
      },
      { 
        name: "Verde", 
        value: "#059669",
        images: [
          "https://placehold.co/400x400/059669/FFFFFF?text=Training+Verde"
        ]
      }
    ],
    description: "Zapatillas versátiles para entrenamiento y uso diario.",
    features: ["Flexibilidad máxima", "Soporte lateral", "Ligero"]
  },

  // Dama - Casuales
  {
    id: 11,
    name: "Velez Mafalda",
    brand: "Velez",
    price: 95000,
    originalPrice: 89.99,
    category: "dama-casuales",
    gender: "dama",
    sizes: [35, 36, 37, 38, 39, 40],
    colors: [
      { 
        name: "Marron", 
        value: "#8f4b0cff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-casual/6.png"
        ]
      },
      { 
        name: "Negro", 
        value: "#000000",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-casual/4.png"
        ]
      },
      { 
        name: "Dorado", 
        value: "#e7b306ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-casual/5.png"
        ]
      }
    ],
    description: "Ballet flats cómodos y elegantes para el día a día.",
    features: ["Pisada cómoda", "Estilo timeless", "Versátil"]
  },
  {
    id: 12,
    name: "Velez Culebra",
    brand: "Velez",
    price: 119.99,
    originalPrice: 149.99,
    category: "dama-casuales",
    gender: "dama",
    sizes: [35,36, 37, 38, 39, 40],
    colors: [
      { 
        name: "Negro", 
        value: "#000000ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-culebra/1.png"
        ]
      },
      { 
        name: "Plata", 
        value: "#b6bec5ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-culebra/2.png"
        ]
      },
      { 
        name: "Dorado", 
        value: "#ecad38ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-culebra/3.png"
        ]
      }
    ],
    description: "Mocasines elegantes con detalles femeninos.",
    features: ["Cuero Sintetico", "Suela flexible", "Detalles ornamentales"]
  },
  {
    id: 13,
    name: "Velez Cordon",
    brand: "Velez",
    price: 119.99,
    originalPrice: 149.99,
    category: "dama-casuales",
    gender: "dama",
    sizes: [35,36, 37, 38, 39, 40],
    colors: [
      { 
        name: "Negro", 
        value: "#000000ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-culebra/1.png"
        ]
      },
      { 
        name: "Plata", 
        value: "#b6bec5ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-culebra/2.png"
        ]
      },
      { 
        name: "Dorado", 
        value: "#ecad38ff",
        images: [
          process.env.PUBLIC_URL + "/images/productos/velez-culebra/3.png"
        ]
      }
    ],
    description: "Mocasines elegantes con detalles femeninos.",
    features: ["Cuero Sintetico", "Suela flexible", "Detalles ornamentales"]
  }
];

export const categories = [
  { id: 'all', name: 'Todos los productos' },
  
  // Caballero
  { id: 'caballero', name: 'Caballero', type: 'gender' },
  { id: 'caballero-deportivos', name: 'Deportivos', type: 'subcategory', parent: 'caballero' },
  { id: 'caballero-casuales', name: 'Casuales', type: 'subcategory', parent: 'caballero' },
  
  // Dama
  { id: 'dama', name: 'Dama', type: 'gender' },
  { id: 'dama-tacones', name: 'Tacones', type: 'subcategory', parent: 'dama' },
  { id: 'dama-sandalias', name: 'Sandalias', type: 'subcategory', parent: 'dama' },
  { id: 'dama-deportivos', name: 'Deportivos', type: 'subcategory', parent: 'dama' },
  { id: 'dama-casuales', name: 'Casuales', type: 'subcategory', parent: 'dama' }
];

// Función para obtener productos por categoría
export const getProductsByCategory = (category) => {
  if (category === 'all') return products;
  if (category === 'caballero') return products.filter(product => product.gender === 'caballero');
  if (category === 'dama') return products.filter(product => product.gender === 'dama');
  return products.filter(product => product.category === category);
};

// Función para obtener subcategorías por género
export const getSubcategoriesByGender = (gender) => {
  return categories.filter(cat => cat.parent === gender);
};