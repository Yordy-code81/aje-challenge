export interface Cliente {
  id?: number;
  nombres: string;
  email: string;
  telefono?: string;
  fecha_creacion?: Date;
  estado: number; // 1 activo, 0 inactivo
}
