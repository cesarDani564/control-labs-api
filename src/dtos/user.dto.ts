export interface ICreateUserDTO {
  nombres: string;
  apellidos: string;
  documento: string;
  correo: string;
  telefono?: string;
  rol: 'aprendiz' | 'instructor' | 'administrador';
}
