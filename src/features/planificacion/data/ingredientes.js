const ing = (id, idReceta, nombre, cantidad, unidad) => ({
  id,
  idReceta,
  nombre,
  cantidad,
  unidad,
});

export const ingredientes = [
  // Receta 1: Pasta
  ing(1, 1, 'Pasta Spaghetti Doria', 250, 'g'),
  ing(2, 1, 'Salsa de tomate Fruco', 150, 'g'),
  ing(11, 1, 'Queso campesino tajado', 50, 'g'),

  // Receta 2: Arroz
  ing(4, 2, 'Arroz blanco Diana', 300, 'g'),
  ing(5, 2, 'Aceite vegetal Gourmet', 30, 'ml'),

  // Receta 3: Sopa
  ing(6, 3, 'Papa pastusa', 400, 'g'),
  ing(7, 3, 'Zanahoria', 2, 'und'),

  // Receta 4: Tortilla
  ing(8, 4, 'Huevos campesinos', 3, 'und'),
  ing(5, 4, 'Aceite vegetal Gourmet', 15, 'ml'),

  // Receta 5: Ajiaco santafereño
  ing(6, 5, 'Papa pastusa', 500, 'g'),
  ing(9, 5, 'Pechuga de pollo', 500, 'g'),
  ing(3, 5, 'Crema de leche Alquería', 100, 'ml'),

  // Receta 6: Arepa con queso y jamón
  ing(10, 6, 'Arepa de maíz blanco', 2, 'und'),
  ing(11, 6, 'Queso campesino tajado', 100, 'g'),
  ing(12, 6, 'Jamón Pietrán', 100, 'g'),

  // Receta 7: Pasta cremosa con Salchicha Ranchera Zenú
  ing(1, 7, 'Pasta Spaghetti Doria', 250, 'g'),
  ing(13, 7, 'Salchicha Ranchera Zenú', 4, 'und'),
  ing(3, 7, 'Crema de leche Alquería', 150, 'ml'),

  // Receta 8: Fettuccine ligero con Jamón Pietrán
  ing(14, 8, 'Pasta Fettuccine Doria', 250, 'g'),
  ing(12, 8, 'Jamón Pietrán', 150, 'g'),

  // Receta 9: Mousse de maracuyá con Galletas Ducales
  ing(15, 9, 'Galletas Ducales Noel', 120, 'g'),
  ing(16, 9, 'Colección de postres con piña', 1, 'und'),
  ing(3, 9, 'Crema de leche Alquería', 200, 'ml'),

  // Receta 10: Café Sello Rojo con Galletas Noel
  ing(17, 10, 'Café Sello Rojo', 40, 'g'),
  ing(18, 10, 'Galletas Saltín Noel', 1, 'und'),

  // Receta 11: Sándwich de Jamón Pietrán y aguacate
  ing(19, 11, 'Pan tajado integral', 2, 'und'),
  ing(12, 11, 'Jamón Pietrán', 100, 'g'),
  ing(20, 11, 'Aguacate Hass', 1, 'und'),
];
