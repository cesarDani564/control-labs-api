import { Request, Response, NextFunction } from 'express';
import { ICreateEnvironmentDTO } from '../dtos/environment.dto';

const isCreateEnvironmentDTO = (
  value: unknown
): value is ICreateEnvironmentDTO => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const environment = value as Record<string, unknown>;
  return (
    typeof environment.nombre === 'string' &&
    environment.nombre.trim() !== '' &&
    typeof environment.bloque === 'string' &&
    environment.bloque.trim() !== '' &&
    typeof environment.piso === 'number' &&
    Number.isInteger(environment.piso) &&
    environment.piso >= 0 &&
    typeof environment.capacidad === 'number' &&
    Number.isInteger(environment.capacidad) &&
    environment.capacidad > 0 &&
    (environment.estado === undefined ||
      environment.estado === 'disponible' ||
      environment.estado === 'ocupado' ||
      environment.estado === 'mantenimiento')
  );
};

export const validateEnvironmentPayload = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const body: unknown = req.body;

  if (!isCreateEnvironmentDTO(body)) {
    res.status(400).json({
      success: false,
      error: 'Datos del ambiente inválidos.'
    });
    return;
  }

  next();
};
