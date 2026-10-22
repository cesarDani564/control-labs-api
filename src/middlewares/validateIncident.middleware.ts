import { Request, Response, NextFunction } from 'express';
import { ICreateIncidentDTO } from '../dtos/incident.dto';

const isCreateIncidentDTO = (value: unknown): value is ICreateIncidentDTO => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const incident = value as Record<string, unknown>;
  return (
    typeof incident.titulo === 'string' &&
    incident.titulo.trim() !== '' &&
    typeof incident.descripcion === 'string' &&
    incident.descripcion.trim() !== '' &&
    typeof incident.aula === 'string' &&
    incident.aula.trim() !== '' &&
    (incident.numeroPC === undefined ||
      (typeof incident.numeroPC === 'number' &&
        Number.isInteger(incident.numeroPC) &&
        incident.numeroPC > 0)) &&
    typeof incident.reportadoPor === 'string' &&
    incident.reportadoPor.trim() !== '' &&
    (incident.prioridad === 'baja' ||
      incident.prioridad === 'media' ||
      incident.prioridad === 'alta')
  );
};

export const validateIncidentPayload = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const body: unknown = req.body;

  if (!isCreateIncidentDTO(body)) {
    res.status(400).json({
      success: false,
      error: 'Datos de la novedad inválidos.'
    });
    return;
  }

  next();
};
