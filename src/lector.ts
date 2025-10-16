import { Usuario } from './usuario';
import { Publicacion } from './publicacion';

export class Lector implements Usuario {
  nombre: string;
  id: number;
  prestamos: Publicacion[];

  constructor(nombre: string, id: number) {
    this.nombre = nombre;
    this.id = id;
    this.prestamos = [];
  }

  prestarPublicacion(pub: Publicacion): void {
    if (pub.disponible) {
      pub.prestar();
      this.prestamos.push(pub);
      console.log(`${this.nombre} prestó: ${pub.titulo}`);
    } else {
      console.log(`${this.nombre} intentó prestar "${pub.titulo}", pero no está disponible.`);
    }
  }

  devolverPublicacion(pub: Publicacion): void {
    const index = this.prestamos.findIndex(p => p.titulo === pub.titulo && p.autor === pub.autor && p.anio === pub.anio);
    if (index !== -1) {
      pub.devolver();
      this.prestamos.splice(index, 1);
      console.log(`${this.nombre} devolvió: ${pub.titulo}`);
    } else {
      throw new Error(`${this.nombre} no tiene prestada la publicación "${pub.titulo}"`);
    }
  }

  mostrarHistorial(): void {
    if (this.prestamos.length === 0) {
      console.log(`👤 Lector: ${this.nombre}\n  ─ Prestó: (ninguna)`);
    } else {
      const titulos = this.prestamos.map(p => p.titulo).join(', ');
      console.log(`👤 Lector: ${this.nombre}\n  ─ Prestó: ${titulos}`);
    }
  }
}
