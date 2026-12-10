/* Proyectos: tarjetas de "Selected work", carrusel del hero y fichas de proyecto.
   El orden de esta lista es el orden en la web (tarjetas, numeración "01 / 09" y "Next project").
   La dirección de cada ficha sale del título: "Señorita" -> #/senorita

   title, subtitle, year  textos de la tarjeta y de la cabecera de la ficha
   short                  (opcional) título corto para el carrusel del hero, si title es largo
   cover                  imagen de portada
   hover                  imagen al pasar el ratón ('' = la portada se amplía)
   tags                   categorías; los filtros usan Branding, Advertising, Packaging, Illustration, Photography
   meta                   tabla de la ficha: category, role, scope, type, tools (texto o lista)
   sections               bloques de la ficha, en orden:
                            { title, text: [párrafos] }
                            { images: [...], columns: 1-4 }                 galería en columnas
                            { images, columns, ratio: '4/5', perRow: 4,    rejilla con proporción fija
                              wide: [índices de imágenes a doble ancho] }
*/
const PROJECTS = [
  {
    title: "HUAWEI nova",
    subtitle: "Launch campaign · Finalist, Jóvenes Creativos El Sol",
    year: "2019",
    cover: "img/huawei-nova_portada.jpg",
    hover: "img/huawei-nova_portada-hover.jpg",
    tags: ["Advertising", "Photography"],
    meta: {
      category: ["Advertising Campaign", "Culture & Lifestyle"],
      role: ["Art Direction", "Graphic Design", "Photography"],
      scope: [
        "Campaign Concept",
        "Visual Identity",
        "Visual Storytelling",
        "Social Media Design",
        "Print Design",
        "Photography"
      ],
      type: "Team Project",
      tools: ["Adobe Suite"]
    },
    sections: [
      {
        title: "Briefing",
        text: [
          "Huawei wanted to launch its HUAWEI nova smartphone range in Spain and connect with Gen Z. The challenge was to move away from traditional tech advertising and present the phone as a style accessory and a means of self-expression, highlighting its design and camera."
        ]
      },
      {
        title: "Objective",
        text: [
          "Create a full launch campaign that would build awareness and set HUAWEI nova apart in a saturated smartphone market."
        ]
      },
      {
        images: ["img/huawei-nova_galeria2-01.jpg", "img/huawei-nova_galeria2-02.jpg"],
        columns: 1
      },
      {
        title: "The claim",
        text: [
          "The claim “Para nosotros, HUAWEI” (“For us, HUAWEI”) aims to create a sense of belonging: it speaks to a generation that shares a common culture while claiming its own identity."
        ]
      },
      {
        images: ["img/huawei-nova_galeria4-01.jpg"],
        columns: 1
      },
      {
        title: "Photography",
        text: [
          "Original photography for the outdoor posters and social media content. Real settings, coloured lighting and bold styling capture the energy of Gen Z."
        ]
      },
      {
        images: [
          "img/huawei-nova_galeria6-01.jpg",
          "img/huawei-nova_galeria6-02.jpg",
          "img/huawei-nova_galeria6-03.jpg",
          "img/huawei-nova_galeria6-04.jpg",
          "img/huawei-nova_galeria6-05.jpg"
        ],
        columns: 3,
        ratio: "4/5",
        perRow: 5
      },
      {
        title: "The campaign",
        text: [
          "The posters and social media content target 16 to 24-year-olds with a fresh, dynamic style. The campaign steps into their everyday lives, showing the smartphone as part of how they live, express themselves and connect with others."
        ]
      },
      {
        images: ["img/huawei-nova_galeria8-01.jpg", "img/huawei-nova_galeria8-02.jpg"],
        columns: 2
      }
    ]
  },
  {
    title: "Newting Newtong",
    subtitle: "Naming, identity & packaging",
    year: "2021",
    cover: "img/newting-newtong_portada.jpg",
    hover: "img/newting-newtong_portada-hover.jpg",
    tags: ["Branding", "Packaging"],
    meta: {
      category: ["Branding", "Packaging"],
      role: ["Concept & Naming", "Graphic Design", "Packaging Prototyping"],
      scope: ["Naming", "Visual Identity", "Packaging Design", "Print Design"],
      type: "Individual Project",
      tools: ["Adobe Suite"]
    },
    sections: [
      {
        title: "Briefing",
        text: [
          "Create a brand from scratch for Newton’s cradle, the classic physics desk toy, and reposition it as a modern decorative object for young people and adults aged 17 to 40."
        ]
      },
      {
        title: "Naming",
        text: [
          "The name combines Newton, whose laws explain the pendulum’s motion, with the “ting-tong” sound the balls make as they collide. Repeating it — Newting, Newtong — mirrors the back-and-forth movement of the balls. The grey “New” in the second word suggests a renewed take on a familiar object.",
          "In the logo, a single line links both words, like the string of the pendulum."
        ]
      },
      {
        title: "Packaging",
        text: [
          "The box opens from the centre like a double door, revealing the pendulum strings printed inside. A window on the cover frames the pendulum icon, while the name splits across both sides: “New/New” on the left, “ting/tong” on the right."
        ]
      },
      {
        images: ["img/newting-newtong_galeria3-01.jpg"],
        columns: 1
      },
      {
        title: "Print design",
        text: [
          "A tri-fold brochure that explains the physics behind the object through Newton’s laws, using the same grey palette and pendulum graphics."
        ]
      },
      {
        images: ["img/newting-newtong_galeria5-01.jpg"],
        columns: 1
      }
    ]
  },
  {
    title: "Señorita",
    subtitle: "Illustrated wine label",
    year: "2023",
    cover: "img/senorita_portada.jpg",
    hover: "",
    tags: ["Illustration", "Packaging"],
    meta: {
      category: ["Illustration", "Packaging"],
      scope: ["Character Design", "Label Design"],
      role: ["Illustration", "Graphic Design"],
      type: "Individual Project",
      tools: ["Adobe Suite", "Procreate"]
    },
    sections: [
      {
        title: "Wine label",
        text: [
          "A character illustration for a young red wine label: a playful devil girl that gives the bottle personality, in a red, black and white palette."
        ]
      },
      {
        images: ["img/senorita_galeria1-01.jpg"],
        columns: 1
      }
    ]
  },
  {
    title: "Street photography",
    subtitle: "Santander, from day to night",
    year: "2024",
    cover: "img/street-photography_portada.jpg",
    hover: "",
    tags: ["Photography"],
    meta: {
      category: ["Photography", "Reportage"],
      role: ["Art Direction", "Photography", "Photo Editing"],
      scope: ["Street", "Architecture", "Portrait", "Product Photography"],
      type: "Individual Project",
      tools: ["Adobe Photoshop", "Adobe Lightroom"]
    },
    sections: [
      {
        title: "Peña Herbosa",
        text: [
          "A photographic portrait of Peña Herbosa, a street in Santander, from day to night: its shops, bars and the people who give it life. The series follows the street’s rhythm, from quiet daytime details to the warm light of its terraces after dark."
        ]
      },
      {
        images: [
          "img/street-photography_galeria1-01.jpg",
          "img/street-photography_galeria1-02.jpg",
          "img/street-photography_galeria1-03.jpg",
          "img/street-photography_galeria1-04.jpg",
          "img/street-photography_galeria1-05.jpg",
          "img/street-photography_galeria1-06.jpg",
          "img/street-photography_galeria1-07.jpg",
          "img/street-photography_galeria1-08.jpg",
          "img/street-photography_galeria1-09.jpg",
          "img/street-photography_galeria1-10.jpg",
          "img/street-photography_galeria1-11.jpg"
        ],
        columns: 4,
        ratio: "2/3",
        perRow: 4,
        wide: [8]
      },
      {
        title: "Santander in Winter",
        text: [
          "The city during the Christmas season: festive lights glowing in the dark and the contrasts of its architecture against the winter sky."
        ]
      },
      {
        images: [
          "img/street-photography_galeria3-01.jpg",
          "img/street-photography_galeria3-02.jpg",
          "img/street-photography_galeria3-03.jpg"
        ],
        columns: 3
      },
      {
        title: "Creative compilation",
        text: ["A more creative and personal series that plays with light, symbolism and contrast."]
      },
      {
        images: [
          "img/street-photography_galeria5-01.jpg",
          "img/street-photography_galeria5-02.jpg",
          "img/street-photography_galeria5-03.jpg"
        ],
        columns: 3
      }
    ]
  },
  {
    title: "Product photography",
    short: "Photography",
    subtitle: "Beer brands in natural settings",
    year: "2024",
    cover: "img/product-photography_portada.jpg",
    hover: "",
    tags: ["Photography"],
    meta: {
      category: ["Photography"],
      role: ["Art Direction", "Photography", "Photo Editing"],
      scope: ["Product Photography"],
      type: "Individual Project",
      tools: ["Adobe Photoshop", "Adobe Lightroom"]
    },
    sections: [
      {
        title: "Beer brands",
        text: [
          "A personal series exploring product photography outdoors. Each bottle is placed in a natural setting (wood, leaves, plants) chosen to echo the character of the brand, using natural light and close-up details to highlight labels and textures."
        ]
      },
      {
        images: [
          "img/product-photography_galeria1-01.jpg",
          "img/product-photography_galeria1-02.jpg",
          "img/product-photography_galeria1-03.jpg",
          "img/product-photography_galeria1-04.jpg",
          "img/product-photography_galeria1-05.jpg",
          "img/product-photography_galeria1-06.jpg"
        ],
        columns: 3
      }
    ]
  },
  {
    title: "@pulvura",
    subtitle: "Apparel, accessories & prints",
    year: "2024",
    cover: "img/pulvura_portada.jpg",
    hover: "",
    tags: ["Illustration"],
    meta: {
      category: ["Illustration", "Apparel Design"],
      role: ["Illustration", "Graphic Design"],
      type: "Individual Project",
      tools: ["Adobe Suite", "Procreate"]
    },
    sections: [
      {
        title: "Illustration brand",
        text: [
          "My own illustration brand, built around a red, black and white visual universe. I create the illustrations and adapt them to apparel, accessories and prints, which I sell at events such as Japan Weekend."
        ]
      },
      {
        images: [
          "img/pulvura_galeria1-01.jpg",
          "img/pulvura_galeria1-02.jpg",
          "img/pulvura_galeria1-03.jpg",
          "img/pulvura_galeria1-04.jpg"
        ],
        columns: 2,
        ratio: "1/1",
        perRow: 2
      }
    ]
  },
  {
    title: "Chess Fundamentals",
    subtitle: "Book cover",
    year: "2023",
    cover: "img/chess-fundamentals_portada.jpg",
    hover: "",
    tags: ["Illustration"],
    meta: {
      category: ["Illustration", "Editorial"],
      scope: ["Book Cover Design"],
      role: ["Illustration", "Graphic Design"],
      type: "Individual Project",
      tools: ["Adobe Suite", "Procreate"]
    },
    sections: [
      {
        title: "Fundamentos del Ajedrez",
        text: [
          "An impossible cube built from chess pieces, an optical illusion that reflects the strategic thinking behind the game."
        ]
      },
      {
        images: ["img/chess-fundamentals_galeria1-01.jpg"],
        columns: 1
      }
    ]
  },
  {
    title: "Horoscope",
    subtitle: "Editorial illustration",
    year: "2024",
    cover: "img/horoscope_portada.jpg",
    hover: "",
    tags: ["Illustration"],
    meta: {
      category: ["Illustration", "Editorial"],
      scope: ["Character Design"],
      role: ["Illustration", "Graphic Design"],
      type: "Individual Project",
      tools: ["Adobe Suite", "Procreate"]
    },
    sections: [
      {
        title: "Editorial illustration",
        text: ["A magazine spread featuring a series of zodiac characters (Aquarius, Scorpio, Taurus and Pisces)."]
      },
      {
        images: ["img/horoscope_galeria1-01.jpg"],
        columns: 1
      }
    ]
  },
  {
    title: "D2fy.es",
    subtitle: "Design, production & product shots",
    year: "2022",
    cover: "img/d2fy-es_portada.jpg",
    hover: "img/d2fy-es_portada-hover.jpg",
    tags: ["Photography", "Branding"],
    meta: {
      category: ["Photography"],
      role: ["Art Direction", "Photography", "Photo Editing"],
      scope: ["Product Photography"],
      type: "Individual Project",
      tools: ["Adobe Photoshop", "Adobe Lightroom"]
    },
    sections: [
      {
        title: "Product photography",
        text: [
          "End-to-end work on each product: design collaboration, production follow-up, studio photography, web upload and promotion."
        ]
      },
      {
        images: [
          "img/d2fy-es_galeria1-01.jpg",
          "img/d2fy-es_galeria1-02.jpg",
          "img/d2fy-es_galeria1-03.jpg",
          "img/d2fy-es_galeria1-04.jpg",
          "img/d2fy-es_galeria1-05.jpg"
        ],
        columns: 3
      }
    ]
  }
];
