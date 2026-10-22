import { Request, Response, NextFunction } from 'express';
import { ICreateEquipmentDTO } from '../dtos/equipment.dto';

const isCreateEquipmentDTO = (
  value: unknown
): value is ICreateEquipmentDTO => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const equipment = value as Record<string, unknown>;
  return (
    typeof equipment.numeroPC === 'number' &&
    Number.isInteger(equipment.numeroPC) &&
    equipment.numeroPC > 0 &&
    typeof equipment.aula === 'string' &&
    equipment.aula.trim() !== '' &&
    typeof equipment.marca === 'string' &&
    equipment.marca.trim() !== '' &&
    typeof equipment.modelo === 'string' &&
    equipment.modelo.trim() !== '' &&
    (equipment.estado === undefined ||
      equipment.estado === 'operativo' ||
      equipment.estado === 'mantenimiento' ||
      equipment.estado === 'de_baja') &&
    (equipment.serie === undefined ||
      (typeof equipment.serie === 'string' && equipment.serie.trim() !== ''))
  );
};

export const validateEquipmentPayload = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const body: unknown = req.body;

  if (!isCreateEquipmentDTO(body)) {
    res.status(400).json({
      success: false,
      error: 'Datos del equipo inválidos.'
    });
    return;
  }

  next();
};
