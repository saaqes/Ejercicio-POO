import { Libro } from './libro';
import { Revista } from './revista';
import { Lector } from './lector';

const libro1 = new Libro('Cien Años de Soledad', 'Gabriel García Márquez', 1967, 471, 'Realismo Mágico');
const libro2 = new Libro('La Ciudad y Los Perros', 'Mario Vargas Llosa', 1963, 350, 'Drama');
const revista1 = new Revista('Muy Interesante', 'Varios Autores', 2024, 128, 'Mayo');

const lector1 = new Lector('Sofía', 1);
const lector2 = new Lector('Mateo', 2);

lector1.prestarPublicacion(libro1);
lector1.prestarPublicacion(revista1);

lector2.prestarPublicacion(libro1);

console.log('');
console.log(libro1.mostrarInfo());
console.log(libro2.mostrarInfo());
console.log(revista1.mostrarInfo());
console.log('');

lector1.mostrarHistorial();
lector2.mostrarHistorial();
console.log('');

try {
  lector2.devolverPublicacion(libro1);
} catch (e) {
  console.log(`  ─ Intentó devolver "${libro1.titulo}", pero ocurrió un error: ${(e as Error).message}`);
}

try {
  lector1.devolverPublicacion(libro1);
} catch (e) {
  console.log((e as Error).message);
}

console.log('');
console.log(libro1.mostrarInfo());
lector1.mostrarHistorial();
