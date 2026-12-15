import { apiRequest } from '@/shared/services';

export function loadHomeMember(): Promise<unknown> {
  return apiRequest('/members/me');
}
