const SUSTITUTOS_CASEROS = [
  {
    patron: /guascas?/i,
    etiqueta: 'guascas',
    alternativa:
      'Usa una mezcla de orégano fresco con un toque de cilantro y una hoja pequeña de laurel al final de la cocción para dar aroma herbal.',
  },
  {
    patron: /papa\s+criolla/i,
    etiqueta: 'papa criolla',
    alternativa:
      'Puedes usar papa pastusa cortada en cubitos muy pequeños o un poco de ahuyama rallada para lograr el mismo espesor y color dorado.',
  },
  {
    patron: /papa\s+sabanera|papa\s+pastusa/i,
    etiqueta: 'ese tipo de papa',
    alternativa:
      'Cualquier papa blanca o amarilla firme sirve; corta una parte más gruesa para textura y otra más fina para espesar el caldo.',
  },
  {
    patron: /queso\s+campesino/i,
    etiqueta: 'queso campesino',
    alternativa:
      'Reemplázalo por queso cuajada, mozzarella fresco o queso costeño ligeramente desalado en agua tibia.',
  },
  {
    patron: /mantequilla/i,
    etiqueta: 'mantequilla',
    alternativa:
      'Puedes usar aceite de coco neutro, aceite vegetal suave o margarina en la misma proporción.',
  },
  {
    patron: /leche\s+de\s+coco/i,
    etiqueta: 'leche de coco',
    alternativa:
      'Licúa coco rallado deshidratado con agua caliente (1 taza de coco por 2 de agua) y cuela con un paño limpio.',
  },
  {
    patron: /ma[ií]z\s+tierno/i,
    etiqueta: 'maíz tierno',
    alternativa:
      'Usa maíz dulce enlatado bien escurrido y enjuagado; si queda muy húmedo, ajusta con 1 cucharada de harina de maíz.',
  },
  {
    patron: /harina\s+de\s+ma[ií]z/i,
    etiqueta: 'harina de maíz',
    alternativa:
      'Sirve harina de maíz blanco o amarillo precocida; si solo tienes blanca, agrega una pizca de cúrcuma o achiote para el color dorado.',
  },
  {
    patron: /crema\s+de\s+leche/i,
    etiqueta: 'crema de leche',
    alternativa:
      'Yogur griego natural sin azúcar o suero costeño aportan una cremosidad deliciosa al servir.',
  },
  {
    patron: /alcaparras?/i,
    etiqueta: 'alcaparras',
    alternativa:
      'Aceitunas verdes picadas muy finas con unas gotas de limón dan un contraste salado-ácido muy parecido.',
  },
  {
    patron: /cebolla\s+larga/i,
    etiqueta: 'cebolla larga',
    alternativa:
      'Usa cebolla cabezona blanca finamente picada o cebollín fresco en cantidad similar.',
  },
  {
    patron: /pl[aá]tano\s+verde/i,
    etiqueta: 'plátano verde',
    alternativa:
      'Si el plátano está pintón (ligeramente amarillo), igual funciona: fríelo a fuego más suave para que no se queme.',
  },
  {
    patron: /uvas?\s+pasas?/i,
    etiqueta: 'uvas pasas',
    alternativa:
      'Arándanos deshidratados o trocitos pequeños de ciruela pasa funcionan igual de bien; también puedes omitirlas.',
  },
  {
    patron: /panela|az[uú]car\s+morena/i,
    etiqueta: 'panela',
    alternativa:
      'Usa azúcar morena, azúcar blanco con unas gotas de miel o piloncillo rallado.',
  },
  {
    patron: /comino/i,
    etiqueta: 'comino',
    alternativa:
      'Una pizca de cilantro molido o pimienta negra recién molida mantiene el toque aromático del sofrito.',
  },
  {
    patron: /aj[ií]/i,
    etiqueta: 'ají fresco',
    alternativa:
      'Mezcla tomate picado, cebolla, cilantro, jugo de limón, sal y unas gotas de salsa picante suave.',
  },
  {
    patron: /cilantro/i,
    etiqueta: 'cilantro',
    alternativa:
      'Perejil liso fresco con unas gotas de limón aporta frescura parecida al terminar el plato.',
  },
]

/**
 * Busca una sugerencia amable de sustitución casera para un ingrediente de paso.
 *
 * @param {string} textoIngrediente
 * @returns {{ etiqueta: string, alternativa: string } | null}
 */
export function obtenerSustitutoIngrediente(textoIngrediente) {
  if (typeof textoIngrediente !== 'string' || !textoIngrediente.trim()) {
    return null
  }

  for (const entrada of SUSTITUTOS_CASEROS) {
    if (entrada.patron.test(textoIngrediente)) {
      return {
        etiqueta: entrada.etiqueta,
        alternativa: entrada.alternativa,
      }
    }
  }

  return null
}
