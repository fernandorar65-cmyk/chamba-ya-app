import { apiRequest } from '@/shared/services';

export function listConversations(): Promise<unknown> {
  return apiRequest('/conversations');
}

export function loadConversation(conversationId: string): Promise<unknown> {
  return apiRequest(`/conversations/${encodeURIComponent(conversationId)}`);
}

export function sendConversationMessage(conversationId: string, body: object): Promise<unknown> {
  return apiRequest(`/conversations/${encodeURIComponent(conversationId)}/messages`, {
    method: 'POST',
    body,
  });
}

export function confirmQuote(conversationId: string, quoteId: string): Promise<unknown> {
  return apiRequest(
    `/conversations/${encodeURIComponent(conversationId)}/quotes/${encodeURIComponent(quoteId)}/confirm`,
    { method: 'POST' },
  );
}
