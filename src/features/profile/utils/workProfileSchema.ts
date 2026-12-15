import { z } from 'zod';

export const workProfileSchema = z.object({
  specialtyIds: z.array(z.string()).min(1, 'Elige al menos una especialidad'),
  districtIds: z.array(z.string()).min(1, 'Elige al menos un distrito'),
  experience: z.string().trim().min(20, 'Cuéntanos un poco más de tu experiencia'),
});

export type WorkProfileValues = z.infer<typeof workProfileSchema>;
