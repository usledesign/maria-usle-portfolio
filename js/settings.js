// Ajustes de los efectos: un juego de valores para ordenador y otro para móvil.
// "Móvil" = pantalla de menos de 620 px de ancho (mob() en js/lib/core.js; el CSS usa el mismo corte).
// cfg() devuelve el juego que toca ahora mismo. Los efectos lo leen al arrancar
// (número de peces, de nenúfares…) o en cada momento (tamaños al redimensionar, velocidades).
const SETTINGS = {
  pc: {
    koi: {                        // peces grandes de la portada
      cantidad: 5,
      profundos: [2, 4],          // cuáles nadan más hondo (más pequeños, oscuros y lentos)
      largo: [78, 106],           // px, mínimo y máximo
      velocidad: [13, 23],        // mínimo y máximo
      fps: 30,                    // fotogramas por segundo de la animación
      celda: 9,                   // px de cada celda del dibujo en cuadritos (más grande = más ligero)
    },
    lluvia: {
      primeraGota: 1200,          // ms tras cargar la página
      cada: [2200, 5500],         // ms entre gotas, mínimo y máximo
    },
    nenufares: {                  // hojas de loto que se pueden arrastrar
      cantidad: 3,
      conFlor: 2,
      tamano: [64, 120],          // px, mínimo y máximo
    },
    pezPequeno: {
      velocidad: { paseo: 1.9, acercarse: 2.5, llamada: 5, empujar: 6, durante_scroll: .9 },
      calmaTrasScroll: 1000,      // ms que sigue tranquilo después de hacer scroll
      esperaFuera: 1500,          // ms fuera de pantalla (o desvanecido) antes de volver
    },
    carrusel: {
      velocidad: .5,              // px por fotograma
      frenoHover: .25,            // multiplicador de velocidad con el ratón encima
      ondulacion: { curva: 46, hundir: 70, vaiven: 5 }, // px: arco hacia los bordes, caída al salir, balanceo
    },
  },
  movil: {
    koi: {
      cantidad: 0,                // de momento sin peces grandes en móvil (el pequeño sigue); antes 3
      profundos: [2],
      largo: [78, 106],
      velocidad: [13, 23],
      fps: 30,
      celda: 9,
    },
    lluvia: {
      primeraGota: 1200,
      cada: [2200, 5500],
    },
    nenufares: {
      cantidad: 3,
      conFlor: 2,
      tamano: [42, 79],           // en móvil ya eran 2/3 del tamaño de ordenador
    },
    pezPequeno: {
      velocidad: { paseo: 1.9, acercarse: 2.5, llamada: 5, empujar: 6, durante_scroll: .9 },
      calmaTrasScroll: 1000,
      esperaFuera: 1500,
    },
    carrusel: {
      velocidad: .5,
      frenoHover: .25,
      ondulacion: { curva: 29, hundir: 44, vaiven: 3 }, // a escala de las imágenes de móvil (120 px)
    },
  },
};
const cfg = () => (mob() ? SETTINGS.movil : SETTINGS.pc);
// número al azar entre [mínimo, máximo]
const rango = ([a, b]) => a + Math.random() * (b - a);
