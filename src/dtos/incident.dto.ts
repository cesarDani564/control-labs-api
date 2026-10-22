export interface ICreateIncidentDTO {
  titulo: string;
  descripcion: string;
  aula: string;
  numeroPC?: number;
  reportadoPor: string;
  prioridad: 'baja' | 'media' | 'alta';
}
