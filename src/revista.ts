import { Publicacion } from './publicacion';

export class Revista extends Publicacion {
  numeroEdicion: number;
  mesPublicacion: string;

  constructor(titulo: string, autor: string, anio: number, numeroEdicion: number, mesPublicacion: string) {
    super(titulo, autor, anio);
    this.numeroEdicion = numeroEdicion;
    this.mesPublicacion = mesPublicacion;
  }

  mostrarInfo(): string {
    return `Revista: "${this.titulo}" — ${this.autor} (${this.anio}) | Edición ${this.numeroEdicion} — Mes: ${this.mesPublicacion} | Disponible: ${this.disponible ? 'Sí' : 'No'}`;
  }
}
