const FOTOS = 'https://www.themealdb.com/images/media/meals'

const receta = (id, nombre, tiempo, kcal, marca = '', foto = '') => ({
  id,
  nombre,
  tiempo,
  kcal,
  marca,
  imagen: foto ? `${FOTOS}/${foto}.jpg` : '',
});

export const recetas = [
  receta(1, 'Pasta', 25, 400, '', 'sutysw1468247559'),
  receta(2, 'Arroz', 20, 300, '', 'kw92t41604181871'),
  receta(3, 'Sopa', 35, 220, '', 'lx1kkj1593349302'),
  receta(4, 'Tortilla', 15, 250, '', 'quuxsx1511476154'),
  receta(5, 'Ajiaco santafereño', 60, 480, '', 'yf5eyw1783804464'),
  receta(6, 'Arepa con queso y jamón', 15, 330, '', 'ejht7k1780092390'),
  receta(7, 'Pasta cremosa con Salchicha Ranchera Zenú', 25, 450, 'Zenú', 'qtqvys1468573168'),
  receta(8, 'Fettuccine ligero con Jamón Pietrán', 20, 320, 'Pietrán · Doria', 'uquqtu1511178042'),
  receta(9, 'Mousse de maracuyá con Galletas Ducales', 15, 280, 'Ducales', 'gkcdpl1764441325'),
  receta(10, 'Café Sello Rojo con Galletas Noel', 10, 180, 'Sello Rojo · Noel', 'yleo1y1784839077'),
  receta(11, 'Sándwich de Jamón Pietrán y aguacate', 10, 290, 'Pietrán', 'djdg8l1784578885'),
];
