import doriaImg from '@/features/catalogo/assets/doria.jpg';
import zenuImg from '@/features/catalogo/assets/zenu.jpg';
import selloRojoImg from '@/features/catalogo/assets/sello-rojo.jpg';
import postresImg from '@/features/catalogo/assets/polet.jpg';
import { normalizarBusquedaNFD } from '@/features/catalogo/utils/normalizarTexto';

const INGREDIENTES = 'https://www.themealdb.com/images/ingredients';

const foto = (nombre) => `${INGREDIENTES}/${encodeURIComponent(nombre)}-small.png`;

export const PASILLOS = ['Productos Nutresa', 'Frutas y verduras', 'Refrigerados', 'Alacena'];

const NUTRESA = PASILLOS[0];
const FRUVER = PASILLOS[1];
const FRIOS = PASILLOS[2];
const ALACENA = PASILLOS[3];

const REGLAS = [
  { clave: 'fettuccine', pasillo: NUTRESA, imagen: foto('Fettuccine') },
  { clave: 'doria', pasillo: NUTRESA, imagen: doriaImg },
  { clave: 'zenu', pasillo: NUTRESA, imagen: zenuImg },
  { clave: 'sello rojo', pasillo: NUTRESA, imagen: selloRojoImg },
  { clave: 'pietran', pasillo: NUTRESA, imagen: foto('Ham') },
  { clave: 'postres', pasillo: NUTRESA, imagen: postresImg },
  { clave: 'ducales', pasillo: NUTRESA, imagen: foto('Digestive Biscuits') },
  { clave: 'saltin', pasillo: NUTRESA, imagen: foto('Digestive Biscuits') },
  { clave: 'noel', pasillo: NUTRESA, imagen: foto('Digestive Biscuits') },
  { clave: 'papa', pasillo: FRUVER, imagen: foto('Potatoes') },
  { clave: 'zanahoria', pasillo: FRUVER, imagen: foto('Carrots') },
  { clave: 'aguacate', pasillo: FRUVER, imagen: foto('Avocado') },
  { clave: 'maracuya', pasillo: FRUVER, imagen: '' },
  { clave: 'queso', pasillo: FRIOS, imagen: foto('Cheese') },
  { clave: 'pollo', pasillo: FRIOS, imagen: foto('Chicken Breast') },
  { clave: 'crema', pasillo: FRIOS, imagen: foto('Double Cream') },
  { clave: 'huevo', pasillo: FRIOS, imagen: foto('Eggs') },
  { clave: 'salsa de tomate', pasillo: ALACENA, imagen: foto('Tomato Puree') },
  { clave: 'arroz', pasillo: ALACENA, imagen: foto('Rice') },
  { clave: 'aceite', pasillo: ALACENA, imagen: foto('Vegetable Oil') },
  { clave: 'arepa', pasillo: ALACENA, imagen: foto('Cornmeal') },
  { clave: 'pan', pasillo: ALACENA, imagen: foto('Bread') },
];

const contieneClave = (texto, clave) => new RegExp(`\\b${clave}`).test(texto);

export function datosIngrediente(nombre = '') {
  const texto = normalizarBusquedaNFD(nombre);
  const regla = REGLAS.find(({ clave }) => contieneClave(texto, clave));
  return regla ? { pasillo: regla.pasillo, imagen: regla.imagen } : { pasillo: ALACENA, imagen: '' };
}

export function agruparPorPasillo(items = []) {
  return PASILLOS.map((pasillo) => {
    const delPasillo = items.filter((item) => datosIngrediente(item.nombre).pasillo === pasillo);
    const ordenados = [...delPasillo].sort((a, b) => Number(Boolean(a.comprado)) - Number(Boolean(b.comprado)));
    const pendientes = delPasillo.filter((item) => !item.comprado).length;
    return { pasillo, items: ordenados, pendientes };
  }).filter((grupo) => grupo.items.length > 0);
}
