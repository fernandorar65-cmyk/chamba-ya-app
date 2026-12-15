import { z } from 'zod';

import { limaDistricts } from '@/shared/constants/districts';

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Escribe tu nombre'),
  district: z.enum(limaDistricts, { message: 'Elige tu distrito' }),
  phone: z.string().regex(/^\d{9}$/, 'Ingresa un celular de 9 dígitos'),
  code: z.string().regex(/^\d{4}$/, 'Ingresa el código de 4 dígitos'),
});

export type RegisterValues = z.infer<typeof registerSchema>;
