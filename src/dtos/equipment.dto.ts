export interface ICreateEquipmentDTO {
  numeroPC: number;
  aula: string;
  marca: string;
  modelo: string;
  estado?: 'operativo' | 'mantenimiento' | 'de_baja';
  serie?: string;
}
