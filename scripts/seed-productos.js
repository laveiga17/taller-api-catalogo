// Inserta productos de ejemplo (datos ficticios) solo si la tabla está vacía.
const db = require('../src/config/db');

const productos = [
  ['Laptop Aurora 14', 'Portátil ligero de 14 pulgadas, 16 GB RAM y SSD de 512 GB', 'Tecnología', 749.99],
  ['Auriculares Nimbo BT', 'Auriculares inalámbricos con cancelación de ruido', 'Tecnología', 89.9],
  ['Cafetera Brisa 12T', 'Cafetera de goteo programable para 12 tazas', 'Hogar', 54.5],
  ['Silla Ergo Plus', 'Silla de oficina ergonómica con soporte lumbar', 'Hogar', 139.0],
  ['Zapatillas Ruta Trail', 'Zapatillas de running para terreno mixto', 'Deportes', 79.99],
  ['Mochila Andes 30L', 'Mochila resistente al agua con compartimento para portátil', 'Accesorios', 45.0],
];

const { total } = db.prepare('SELECT COUNT(*) AS total FROM productos').get();
if (total > 0) {
  console.log(`Ya existen ${total} productos; no se insertó nada.`);
} else {
  const ins = db.prepare('INSERT INTO productos (nombre, descripcion, categoria, precio) VALUES (?, ?, ?, ?)');
  db.transaction((filas) => filas.forEach((f) => ins.run(...f)))(productos);
  console.log(`${productos.length} productos de ejemplo insertados.`);
}
