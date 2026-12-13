const CLOUDINARY = 'https://res.cloudinary.com/koh1braz/image/upload/f_auto/q_auto'

export const recetas = [
  {
    id: 1,
    nombreReceta: 'Arepas de choclo',
    imagenUrl: `${CLOUDINARY}/Arepa-Chocolo.jpg`,
    imagen: `${CLOUDINARY}/Arepa-Chocolo.jpg`,
    descripcion: 'Arepas dulces de maíz tierno, doradas y servidas con queso.',
    tiempoPreparacion: 15,
    tiempoCoccion: 20,
    porciones: 4,
    dificultad: 'facil',
    categoria: 'Desayunos colombianos',
    estado: 'publicada',
    ingredientes: [
      {
        id: 101,
        nombreIngrediente: 'Maíz tierno desgranado',
        cantidad: 500,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 102,
        nombreIngrediente: 'Queso campesino rallado',
        cantidad: 250,
        unidad: 'g',
        productoNutresa: { nombre: 'Queso Campesino', marca: 'Colanta / Nutresa' },
      },
      {
        id: 103,
        nombreIngrediente: 'Mantequilla',
        cantidad: 2,
        unidad: 'cdas',
        productoNutresa: { nombre: 'Mantequilla con sal', marca: 'La Fina' },
      },
    ],
    pasos: [
      {
        numeroPaso: 1,
        titulo: 'Muele y sazona el maíz tierno',
        descripcion:
          'Coloca el maíz tierno bien escurrido en la licuadora o procesador con una pizca de sal y un toque de azúcar si lo prefieres más dulce. Procesa en pulsos cortos hasta lograr una masa cremosa con ligera textura de grano.',
        ingredientesPaso: [
          '500 g de maíz tierno desgranado',
          '1 pizca de sal',
          '1 cda de azúcar (opcional)',
        ],
        subpasos: [
          'Escurre muy bien el maíz tierno para evitar exceso de líquido en la masa.',
          'Procesa en pulsos cortos hasta obtener una pasta espesa y homogénea.',
          'Prueba el punto de sal y transfiere la mezcla a un tazón amplio.',
        ],
        tipChef:
          'No licúes en exceso: si la masa queda demasiado líquida, puedes darle cuerpo agregando 1 o 2 cucharadas de harina de maíz precocida.',
        temporizadorSegundos: 180,
      },
      {
        numeroPaso: 2,
        titulo: 'Integra el queso campesino y la mantequilla',
        descripcion:
          'Derrite la mantequilla sin dejar que se queme y viértela tibia sobre la masa de maíz. Añade la mitad del queso campesino rallado y mezcla con movimientos envolventes; reserva el resto del queso para el relleno o para gratinar al servir.',
        ingredientesPaso: [
          '250 g de queso campesino rallado (divide en dos partes)',
          '2 cdas de mantequilla derretida',
        ],
        subpasos: [
          'Derrite la mantequilla a fuego muy bajo y déjala templar un momento.',
          'Incorpora la mantequilla y la mitad del queso rallado a la masa.',
          'Deja reposar la mezcla 5 minutos para que tome consistencia firme.',
        ],
        tipChef:
          'El reposo de 5 minutos permite que el almidón natural del maíz absorba la humedad y hace mucho más fácil armar las arepas sin que se rompan.',
        temporizadorSegundos: 300,
      },
      {
        numeroPaso: 3,
        titulo: 'Asa hasta dorar y sirve con queso fundido',
        descripcion:
          'Calienta una sartén antiadherente o plancha a fuego medio-bajo y úntala ligeramente con mantequilla. Vierte porciones de masa formando discos de 1 cm de grosor y cocina con paciencia hasta que los bordes se doren antes de voltear.',
        ingredientesPaso: [
          'Masa de choclo reposada',
          'Mantequilla extra para engrasar la sartén',
          'Queso campesino reservado para cubrir',
        ],
        subpasos: [
          'Precalienta la sartén a fuego medio-bajo y engrásala suavemente.',
          'Cocina cada arepa 4 minutos por el primer lado hasta que forme costra dorada.',
          'Voltea con espátula ancha, dora 4 minutos más y corona con el queso reservado.',
        ],
        tipChef:
          'La clave está en el fuego medio-bajo: el azúcar natural del choclo se carameliza rápido y un fuego alto las quemaría por fuera dejándolas crudas por dentro.',
        temporizadorSegundos: 480,
      },
    ],
  },
  {
    id: 2,
    nombreReceta: 'Ajiaco santafereño',
    imagenUrl: `${CLOUDINARY}/ajiaco.jpg`,
    imagen: `${CLOUDINARY}/ajiaco.jpg`,
    descripcion: 'Sopa tradicional de pollo, papas y guascas, acompañada de crema y alcaparras.',
    tiempoPreparacion: 25,
    tiempoCoccion: 70,
    porciones: 6,
    dificultad: 'media',
    categoria: 'Sopas tradicionales',
    estado: 'publicada',
    ingredientes: [
      {
        id: 201,
        nombreIngrediente: 'Pechugas de pollo con hueso',
        cantidad: 2,
        unidad: 'und',
        productoNutresa: null,
      },
      {
        id: 202,
        nombreIngrediente: 'Mazorcas',
        cantidad: 2,
        unidad: 'und',
        productoNutresa: null,
      },
      {
        id: 203,
        nombreIngrediente: 'Papa sabanera',
        cantidad: 500,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 204,
        nombreIngrediente: 'Papa pastusa',
        cantidad: 500,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 205,
        nombreIngrediente: 'Papa criolla',
        cantidad: 400,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 206,
        nombreIngrediente: 'Guascas',
        cantidad: 1,
        unidad: 'manojo',
        productoNutresa: null,
      },
      {
        id: 207,
        nombreIngrediente: 'Cebolla larga',
        cantidad: 2,
        unidad: 'tallos',
        productoNutresa: null,
      },
      {
        id: 208,
        nombreIngrediente: 'Crema de leche',
        cantidad: 200,
        unidad: 'ml',
        productoNutresa: { nombre: 'Crema de leche', marca: 'Genérica' },
      },
      {
        id: 209,
        nombreIngrediente: 'Alcaparras',
        cantidad: 3,
        unidad: 'cdas',
        productoNutresa: null,
      },
    ],
    pasos: [
      {
        numeroPaso: 1,
        titulo: 'Prepara el fondo aromático de pollo y mazorca',
        descripcion:
          'En una olla grande, lleva a ebullición agua con las pechugas de pollo, cebolla larga machacada, ajo, sal y las mazorcas partidas en trozos. Cocina a fuego medio retirando la espuma superficial para lograr un caldo limpio y sabroso.',
        ingredientesPaso: [
          '2 pechugas de pollo con hueso',
          '2 mazorcas partidas en tercios',
          '2 tallos de cebolla larga y 2 dientes de ajo',
          '2.5 litros de agua y sal al gusto',
        ],
        subpasos: [
          'Limpia las pechugas y corta las mazorcas en trozos uniformes.',
          'Pon todo en la olla con agua fría, cebolla larga, ajo y sal.',
          'Hierve suavemente durante 25 minutos hasta que el pollo esté tierno.',
        ],
        tipChef:
          'Arrancar desde agua fría extrae mucho mejor el sabor del pollo y la mazorca. Retira las pechugas en cuanto estén cocidas para que no se resequen.',
        temporizadorSegundos: 1500,
      },
      {
        numeroPaso: 2,
        titulo: 'Incorpora las tres papas para lograr el espesor clásico',
        descripcion:
          'Retira las pechugas para desmecharlas. Agrega al caldo primero la papa sabanera y la papa pastusa en rodajas; pasados 10 minutos, añade la papa criolla pelada para que se deshaga parcialmente y dé ese color dorado y textura cremosa.',
        ingredientesPaso: [
          '500 g de papa sabanera en rodajas',
          '500 g de papa pastusa en rodajas',
          '400 g de papa criolla lavada',
        ],
        subpasos: [
          'Retira el pollo del caldo y resérvalo tapado para desmechar.',
          'Agrega papa sabanera y pastusa y cocina a fuego medio 10 minutos.',
          'Añade la papa criolla y cocina 20 minutos más revolviendo suavemente el fondo.',
        ],
        tipChef:
          'Remueve desde el fondo con cuchara de madera cada 5 minutos: la papa criolla espesa rápido y puede pegarse si la olla se descuida.',
        temporizadorSegundos: 1200,
      },
      {
        numeroPaso: 3,
        titulo: 'Perfuma con guascas y arma los acompañamientos',
        descripcion:
          'Baja el fuego al mínimo, incorpora las hojas de guasca lavadas y devuelve parte del pollo desmechado para que se impregne de aroma. Cocina solo 5 minutos más y sirve bien caliente con crema de leche, alcaparras y aguacate.',
        ingredientesPaso: [
          '1 manojo fresco de guascas',
          'Pollo desmechado',
          'Crema de leche, alcaparras y aguacate para servir',
        ],
        subpasos: [
          'Desmecha el pollo en hebras generosas y ajusta la sal del caldo.',
          'Agrega las guascas al final y cocina 5 minutos a fuego bajo sin hervir fuerte.',
          'Sirve en plato hondo con mazorca, pollo encima y los acompañamientos al lado.',
        ],
        tipChef:
          'Agrega las guascas siempre en los últimos 5 minutos; si hierven demasiado tiempo pierden su perfume herbal y pueden amargar ligeramente el ajiaco.',
        temporizadorSegundos: 300,
      },
    ],
  },
  {
    id: 3,
    nombreReceta: 'Patacones con hogao',
    imagenUrl: `${CLOUDINARY}/paracon-hogao.jpg`,
    imagen: `${CLOUDINARY}/paracon-hogao.jpg`,
    descripcion: 'Patacones crujientes acompañados de hogao casero.',
    tiempoPreparacion: 15,
    tiempoCoccion: 20,
    porciones: 4,
    dificultad: 'facil',
    categoria: 'Entradas y pasabocas',
    estado: 'publicada',
    ingredientes: [
      {
        id: 301,
        nombreIngrediente: 'Plátano verde',
        cantidad: 2,
        unidad: 'und',
        productoNutresa: null,
      },
      {
        id: 302,
        nombreIngrediente: 'Aceite vegetal',
        cantidad: 500,
        unidad: 'ml',
        productoNutresa: null,
      },
      {
        id: 303,
        nombreIngrediente: 'Tomate maduro',
        cantidad: 3,
        unidad: 'und',
        productoNutresa: null,
      },
      {
        id: 304,
        nombreIngrediente: 'Cebolla larga',
        cantidad: 3,
        unidad: 'tallos',
        productoNutresa: null,
      },
      {
        id: 305,
        nombreIngrediente: 'Ajo',
        cantidad: 1,
        unidad: 'diente',
        productoNutresa: null,
      },
      {
        id: 306,
        nombreIngrediente: 'Sal',
        cantidad: 1,
        unidad: 'cdta',
        productoNutresa: null,
      },
    ],
    pasos: [
      {
        numeroPaso: 1,
        titulo: 'Primera fritura suave del plátano verde',
        descripcion:
          'Pela los plátanos verdes, córtalos en cilindros de 3 cm y fríelos en aceite a temperatura media-baja. Esta primera cocción busca ablandar el interior del plátano sin dorarlo por fuera para que se deje aplastar sin agrietarse.',
        ingredientesPaso: [
          '2 plátanos verdes firmes',
          'Aceite vegetal suficiente para freír',
        ],
        subpasos: [
          'Pela el plátano haciendo cortes longitudinales en la cáscara y corta trozos de 3 cm.',
          'Fríe a fuego medio-bajo durante 6 minutos girándolos para cocción pareja.',
          'Retira sobre papel absorbente cuando al pincharlos se sientan suaves.',
        ],
        tipChef:
          'Si el aceite está demasiado caliente en la primera fritura, el plátano se sella por fuera y queda duro en el centro, haciendo que se parta al aplastarlo.',
        temporizadorSegundos: 360,
      },
      {
        numeroPaso: 2,
        titulo: 'Aplasta y logra el crocante dorado',
        descripcion:
          'Aplasta cada trozo aún tibio entre dos tablas o con una pataconera hasta dejar discos finos de medio centímetro. Sube el fuego del aceite a medio-alto y fríe por segunda vez hasta que queden bien dorados y crujientes.',
        ingredientesPaso: [
          'Trozos de plátano prefritos',
          'Sal marina o sal fina al gusto',
          'Agua con ajo machacado (opcional para remojar)',
        ],
        subpasos: [
          'Aplasta cada trozo en caliente con presión firme y uniforme.',
          'Fríe en aceite bien caliente 3 minutos por lado hasta lograr color dorado intenso.',
          'Escurre sobre papel absorbente y espolvorea sal de inmediato mientras están calientes.',
        ],
        tipChef:
          'Pasar rápidamente los discos aplastados por agua fría con sal y ajo antes de la segunda fritura (escurriendo bien) les da un sabor increíble y mayor crocancia.',
        temporizadorSegundos: 360,
      },
      {
        numeroPaso: 3,
        titulo: 'Sofríe el hogao casero y sirve al instante',
        descripcion:
          'En una sartén con un chorrito de aceite, sofríe la cebolla larga finamente picada con ajo, luego agrega tomate maduro en cubitos, comino y color. Cocina a fuego suave hasta obtener una salsa jugosa y brillante para coronar los patacones.',
        ingredientesPaso: [
          '3 tomates maduros picados en cubos pequeños',
          '3 tallos de cebolla larga picados',
          '1 diente de ajo, pizca de comino y sal',
        ],
        subpasos: [
          'Sofríe la cebolla larga y el ajo 3 minutos hasta que estén fragantes.',
          'Agrega el tomate, comino y sal y cocina 6 minutos machacando ligeramente.',
          'Sirve una cucharada generosa de hogao caliente sobre cada patacón crujiente.',
        ],
        tipChef:
          'Pon el hogao sobre los patacones justo al llevarlos a la mesa para que conserven todo su crujido hasta el último bocado.',
        temporizadorSegundos: 360,
      },
    ],
  },
  {
    id: 4,
    nombreReceta: 'Arroz con coco',
    imagenUrl: `${CLOUDINARY}/Arroz-coco.jpg`,
    imagen: `${CLOUDINARY}/Arroz-coco.jpg`,
    descripcion: 'Arroz costeño cocinado con leche de coco y un toque dulce.',
    tiempoPreparacion: 10,
    tiempoCoccion: 35,
    porciones: 5,
    dificultad: 'media',
    categoria: 'Acompañamientos costeños',
    estado: 'publicada',
    ingredientes: [
      {
        id: 401,
        nombreIngrediente: 'Arroz blanco',
        cantidad: 2,
        unidad: 'tazas',
        productoNutresa: null,
      },
      {
        id: 402,
        nombreIngrediente: 'Leche de coco',
        cantidad: 4,
        unidad: 'tazas',
        productoNutresa: null,
      },
      {
        id: 403,
        nombreIngrediente: 'Panela rallada',
        cantidad: 2,
        unidad: 'cdas',
        productoNutresa: null,
      },
      {
        id: 404,
        nombreIngrediente: 'Uvas pasas',
        cantidad: 0.33,
        unidad: 'taza',
        productoNutresa: null,
      },
      {
        id: 405,
        nombreIngrediente: 'Sal',
        cantidad: 1,
        unidad: 'cdta',
        productoNutresa: null,
      },
    ],
    pasos: [
      {
        numeroPaso: 1,
        titulo: 'Prepara el titoté dorado de coco',
        descripcion:
          'Lleva la primera leche de coco (la más espesa) a una olla amplia a fuego medio. Déjala hervir y reducirse pacientemente hasta que el agua se evapore, el aceite natural se separe y los sólidos se caramelicen en bolitas color caramelo oscuro.',
        ingredientesPaso: [
          '1 taza de primera leche de coco',
          '2 cdas de azúcar morena o panela rallada',
        ],
        subpasos: [
          'Vierte la primera leche de coco en la olla y cocina a fuego medio sin tapar.',
          'Remueve con cuchara de madera cuando empiece a espesar y soltar aceite.',
          'Cuando el titoté tome color caramelo intenso (sin quemarse), añade el azúcar.',
        ],
        tipChef:
          'El color del arroz depende del titoté: busca un tono caramelo tostado y aromático, nunca negro, porque si se quema amargará toda la preparación.',
        temporizadorSegundos: 600,
      },
      {
        numeroPaso: 2,
        titulo: 'Integra la segunda leche, sal y uvas pasas',
        descripcion:
          'Con cuidado (puede chisporrotear por el calor del titoté), vierte la segunda leche de coco o agua tibia, agrega la sal y las uvas pasas. Mezcla bien para disolver el caramelo pegado al fondo y lleva a hervor suave.',
        ingredientesPaso: [
          '3 tazas de segunda leche de coco',
          '1 cdta de sal',
          '1/3 taza de uvas pasas',
        ],
        subpasos: [
          'Vierte el líquido poco a poco raspando suavemente el fondo para soltar el titoté.',
          'Agrega la sal y las uvas pasas y prueba el equilibrio dulce-salado.',
          'Espera a que rompa hervor uniforme antes de añadir el arroz.',
        ],
        tipChef:
          'El líquido debe sentirse ligeramente más dulce y salado de lo normal antes de echar el arroz, ya que los granos absorberán y suavizarán el sabor.',
        temporizadorSegundos: 240,
      },
      {
        numeroPaso: 3,
        titulo: 'Cocina el arroz hasta lograr grano suelto',
        descripcion:
          'Agrega el arroz lavado y escurrido, revuelve una sola vez y cocina a fuego medio hasta que el líquido se evapore y aparezcan pequeños huequitos en la superficie. Tapa bien y baja el fuego al mínimo para terminar la cocción al vapor.',
        ingredientesPaso: [
          '2 tazas de arroz blanco lavado y escurrido',
          'Coco tostado en láminas para decorar (opcional)',
        ],
        subpasos: [
          'Incorpora el arroz y deja secar destapado a fuego medio unos 8 minutos.',
          'Tapa la olla, reduce el fuego al mínimo y cocina 20 minutos sin destapar.',
          'Apaga el fuego, deja reposar 5 minutos y suelta los granos suavemente con tenedor.',
        ],
        tipChef:
          'Evita destapar la olla durante los 20 minutos a fuego mínimo: el vapor atrapado es lo que garantiza un arroz parejo, brillante y suelto.',
        temporizadorSegundos: 1200,
      },
    ],
  },
  {
    id: 5,
    nombreReceta: 'Empanadas de carne',
    imagenUrl: `${CLOUDINARY}/Empanada-carne.jpg`,
    imagen: `${CLOUDINARY}/Empanada-carne.jpg`,
    descripcion: 'Empanadas de maíz rellenas de carne y papa, servidas con ají.',
    tiempoPreparacion: 40,
    tiempoCoccion: 25,
    porciones: 8,
    dificultad: 'media',
    categoria: 'Antojos tradicionales',
    estado: 'publicada',
    ingredientes: [
      {
        id: 501,
        nombreIngrediente: 'Harina de maíz amarillo precocida',
        cantidad: 2,
        unidad: 'tazas',
        productoNutresa: null,
      },
      {
        id: 502,
        nombreIngrediente: 'Carne de res desmechada',
        cantidad: 300,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 503,
        nombreIngrediente: 'Papa pastusa',
        cantidad: 250,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 504,
        nombreIngrediente: 'Hogao casero',
        cantidad: 1,
        unidad: 'taza',
        productoNutresa: null,
      },
      {
        id: 505,
        nombreIngrediente: 'Aceite vegetal',
        cantidad: 750,
        unidad: 'ml',
        productoNutresa: null,
      },
      {
        id: 506,
        nombreIngrediente: 'Ají y limón para servir',
        cantidad: 1,
        unidad: 'porción',
        productoNutresa: null,
      },
    ],
    pasos: [
      {
        numeroPaso: 1,
        titulo: 'Prepara el guiso jugoso de carne y papa',
        descripcion:
          'Mezcla la carne desmechada con papa cocida en cubos pequeños (pisando algunos cubos para dar ligazón) y hogao bien sazonado con comino y cilantro. Deja enfriar el relleno por completo antes de armar las empanadas.',
        ingredientesPaso: [
          '300 g de carne de res cocida y desmechada',
          '250 g de papa pastusa cocida en cubitos',
          '1 taza de hogao casero, comino y cilantro picado',
        ],
        subpasos: [
          'Integra la carne desmechada con el hogao caliente a fuego bajo 5 minutos.',
          'Añade la papa cocida, aplasta una pequeña parte para dar cremosidad y apaga.',
          'Deja enfriar el relleno para que no ablande ni rompa la masa al cerrar.',
        ],
        tipChef:
          'Un relleno frío y ligeramente compacto (no aguado) es el secreto para que las empanadas cierren perfecto y no se abran en el aceite.',
        temporizadorSegundos: 300,
      },
      {
        numeroPaso: 2,
        titulo: 'Amasa el maíz y arma las empanadas',
        descripcion:
          'Hidrata la harina de maíz amarillo con agua tibia, sal y un toque de color o achiote hasta lograr una masa suave que no se agriete en los bordes. Forma bolitas, aplánalas sobre un plástico, coloca relleno y sella en media luna.',
        ingredientesPaso: [
          '2 tazas de harina de maíz amarillo precocida',
          '2 1/4 tazas de agua tibia',
          '1 cdta de sal y 1/2 cdta de color',
        ],
        subpasos: [
          'Amasa 3 minutos hasta lograr textura suave y moldeable sin grietas.',
          'Aplana cada porción entre plástico formando discos delgados y parejos.',
          'Rellena en el centro, dobla en media luna y presiona los bordes con un molde o taza.',
        ],
        tipChef:
          'Si los bordes de la masa se cuartean al aplastar, agrégale cucharadas pequeñas de agua tibia y vuelve a amasar; una masa bien hidratada nunca se abre.',
        temporizadorSegundos: 420,
      },
      {
        numeroPaso: 3,
        titulo: 'Fríe hasta dorar y sirve con ají fresco',
        descripcion:
          'Calienta abundante aceite a fuego medio-alto y fríe las empanadas en tandas pequeñas para no bajar la temperatura. Voltéalas suavemente hasta que estén doradas y crocantes, escúrrelas y acompáñalas con ají casero y limón.',
        ingredientesPaso: [
          'Empanadas armadas',
          'Aceite vegetal para fritura profunda',
          'Ají fresco y cascos de limón para servir',
        ],
        subpasos: [
          'Verifica que el aceite esté bien caliente probando con una bolita pequeña de masa.',
          'Fríe en tandas de 3 o 4 unidades durante 5 minutos hasta dorar parejo.',
          'Escurre sobre papel absorbente 2 minutos y sirve calientes con ají y limón.',
        ],
        tipChef:
          'No sobrecargues el sartén con muchas empanadas a la vez: si el aceite pierde temperatura absorberán grasa en lugar de quedar livianas y crocantes.',
        temporizadorSegundos: 300,
      },
    ],
  },
]
