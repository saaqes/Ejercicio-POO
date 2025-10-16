export class Publicacion {
  titulo: string;
  autor: string;
  anio: number;
  disponible: boolean;

  constructor(titulo: string, autor: string, anio: number) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.disponible = true;
  }

  mostrarInfo(): string {
    return `${this.titulo} - ${this.autor} (${this.anio}) | Disponible: ${this.disponible ? 'Sí' : 'No'}`;
  }

  prestar(): void {
    this.disponible = false;
  }

  devolver(): void {
    this.disponible = true;
  }
}
