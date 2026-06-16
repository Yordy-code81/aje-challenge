import { z } from 'zod';

export const CreateClienteSchema = z.object({
  nombres: z.string().min(1, 'El nombre es requerido').max(255),
  email: z.string().email('Debe ser un correo electrónico válido').max(255),
  telefono: z.string().max(50).optional(),
  estado: z.number().int('El estado debe ser un número entero'),
});

export type CreateClienteDTO = z.infer<typeof CreateClienteSchema>;

export const UpdateClienteSchema = z.object({
  nombres: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').optional(),
  email: z.string().email('El correo electrónico no es válido').optional(),
  telefono: z.string().optional(),
  estado: z.number().int().min(0).max(1).optional(),
});

export type UpdateClienteDTO = z.infer<typeof UpdateClienteSchema>;
