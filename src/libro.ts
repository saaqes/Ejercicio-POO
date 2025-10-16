import { Publicacion } from './publicacion';

export class Libro extends Publicacion {
  paginas: number;
  genero: string;

  constructor(titulo: string, autor: string, anio: number, paginas: number, genero: string) {
    super(titulo, autor, anio);
    this.paginas = paginas;
    this.genero = genero;
  }

  mostrarInfo(): string {
    return `Libro: "${this.titulo}" — ${this.autor} (${this.anio}) | Género: ${this.genero} | Páginas: ${this.paginas} | Disponible: ${this.disponible ? 'Sí' : 'No'}`;
  }
}
