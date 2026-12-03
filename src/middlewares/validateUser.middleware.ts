import { Request, Response, NextFunction } from 'express';
import { ICreateUserDTO } from '../dtos/user.dto';

const isCreateUserDTO = (value: unknown): value is ICreateUserDTO => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.nombres === 'string' &&
    user.nombres.trim() !== '' &&
    typeof user.apellidos === 'string' &&
    user.apellidos.trim() !== '' &&
    typeof user.documento === 'string' &&
    user.documento.trim() !== '' &&
    typeof user.correo === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.correo) &&
    (user.telefono === undefined ||
      (typeof user.telefono === 'string' && user.telefono.trim() !== '')) &&
    (user.rol === 'aprendiz' ||
      user.rol === 'instructor' ||
      user.rol === 'administrador')
  );
};

export const validateUserPayload = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const body: unknown = req.body;

  if (!isCreateUserDTO(body)) {
    res.status(400).json({
      success: false,
      error: 'Datos del usuario inválidos.'
    });
    return;
  }

  next();
};
