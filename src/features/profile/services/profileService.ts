import { apiRequest } from '@/shared/services';

export function loadMemberProfile(): Promise<unknown> {
  return apiRequest('/members/me/profile');
}

export function loadWorkProfile(): Promise<unknown> {
  return apiRequest('/members/me/work-profile');
}

export function saveWorkProfile(body: object): Promise<unknown> {
  return apiRequest('/members/me/work-profile', { method: 'PUT', body });
}
