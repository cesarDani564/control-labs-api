export interface ICreateEnvironmentDTO {
  nombre: string;
  bloque: string;
  piso: number;
  capacidad: number;
  estado?: 'disponible' | 'ocupado' | 'mantenimiento';
}
