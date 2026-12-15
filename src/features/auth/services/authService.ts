import { z } from 'zod';

import type { AccountRole } from '@/features/auth/types/AccountRole';
import type { RegisterValues } from '@/features/auth/utils/registerSchema';
import { apiRequest, setAccessToken } from '@/shared/services';

const registerResponseSchema = z.object({
  accessToken: z.string().min(1),
  memberId: z.string().min(1),
});

export type RegisterSession = z.infer<typeof registerResponseSchema>;

export async function requestVerificationCode(phone: string): Promise<void> {
  await apiRequest('/auth/verification-code', z.object({ sent: z.literal(true) }), {
    method: 'POST',
    body: { phone },
  });
}

export async function registerAccount(role: AccountRole, values: RegisterValues): Promise<RegisterSession> {
  const session = await apiRequest('/auth/register', registerResponseSchema, {
    method: 'POST',
    body: {
      role,
      fullName: values.fullName,
      district: values.district,
      phone: values.phone,
      verificationCode: values.code,
    },
  });
  setAccessToken(session.accessToken);
  return session;
}
