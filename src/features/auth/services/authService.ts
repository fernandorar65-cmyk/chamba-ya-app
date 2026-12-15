import { apiRequest } from '@/shared/services';

export function requestVerificationCode(body: object): Promise<unknown> {
  return apiRequest('/auth/verification-code', { method: 'POST', body });
}

export function registerAccount(body: object): Promise<unknown> {
  return apiRequest('/auth/register', { method: 'POST', body });
}
