import { z } from 'zod';

import { apiRequest } from '@/shared/services';

const memberSchema = z.object({
  firstName: z.string().min(1),
  districtLabel: z.string().min(1),
  photoUrl: z.string().min(1),
});

export type HomeMember = z.infer<typeof memberSchema>;

export function loadHomeMember(): Promise<HomeMember> {
  return apiRequest('/members/me', memberSchema);
}
