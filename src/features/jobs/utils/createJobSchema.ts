import { z } from 'zod';

export const jobCategories = ['Gasfitería', 'Electricidad', 'Limpieza', 'Mudanzas', 'Pintura', 'Ayudantes'] as const;
export const jobSpecialties = ['Termas y fugas', 'Grifería', 'Desagüe'] as const;
export const workerCounts = ['1 trabajador', '2 trabajadores', '3+ trabajadores'] as const;
export const jobDistricts = ['Surco', 'Miraflores', 'San Miguel', 'Callao', 'San Borja'] as const;
export const jobDurations = ['1 - 2 horas', '2 - 3 horas', 'Medio día', 'Todo el día'] as const;

export const createJobSchema = z.object({
  title: z.string().trim().min(8, 'Describe el trabajo en el título'),
  description: z.string().trim().min(20, 'Cuéntanos un poco más del trabajo'),
  category: z.string().min(1, 'Elige una categoría'),
  specialty: z.string().min(1, 'Elige una especialidad'),
  workerCount: z.string().min(1, 'Indica cuántos trabajadores'),
  district: z.string().min(1, 'Elige un distrito'),
  schedule: z.string().trim().min(3, 'Indica fecha y horario'),
  duration: z.string().min(1, 'Elige una duración'),
  budgetSoles: z
    .string()
    .regex(/^\d+$/, 'Ingresa un monto en soles')
    .refine((value) => Number(value) > 0, 'El monto debe ser mayor a 0'),
});

export type CreateJobValues = z.infer<typeof createJobSchema>;

export const createJobDefaults: CreateJobValues = {
  title: 'Instalación de terma eléctrica y llave de paso',
  description:
    'Necesito instalar una terma de 50L en baño principal y cambiar llave de paso que gotea. Ya cuento con la terma nueva.',
  category: 'Gasfitería',
  specialty: 'Termas y fugas',
  workerCount: '1 trabajador',
  district: 'Surco',
  schedule: 'Mañana, 10:00 a.m.',
  duration: '2 - 3 horas',
  budgetSoles: '150',
};
