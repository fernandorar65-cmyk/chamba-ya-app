import { useCallback, useEffect, useState } from 'react';

import {
  confirmQuote,
  listConversations,
  loadConversation,
  sendConversationMessage,
} from '@/features/messages/services/messageService';
import type { ConversationSummary, ConversationThread } from '@/features/messages/types/Conversation';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';
import { apiErrorMessage } from '@/shared/services';

export type MessagePane = 'thread' | 'inbox';

export function useMessages() {
  const inboxLoader = useCallback(async (): Promise<readonly ConversationSummary[] | null> => {
    await listConversations();
    return null;
  }, []);
  const inbox = useLocalCatalog(inboxLoader);
  const [pane, setPane] = useState<MessagePane>('thread');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const first = inbox.data?.[0];
    if (!activeId && first) setActiveId(first.id);
  }, [activeId, inbox.data]);

  const threadLoader = useCallback(async (): Promise<ConversationThread | null> => {
    if (!activeId) return null;
    await loadConversation(activeId);
    return null;
  }, [activeId]);
  const thread = useLocalCatalog(threadLoader);

  const openConversation = (conversationId: string) => {
    setActiveId(conversationId);
    setPane('thread');
    setActionError(null);
  };

  const send = async () => {
    const body = draft.trim();
    if (!activeId || body.length === 0) return;
    setIsSending(true);
    setActionError(null);
    try {
      await sendConversationMessage(activeId, { body });
      setDraft('');
      thread.reload();
      inbox.reload();
    } catch (caught) {
      setActionError(apiErrorMessage(caught));
    } finally {
      setIsSending(false);
    }
  };

  const confirm = async () => {
    const quote = thread.data?.quote;
    if (!activeId || !quote || quote.confirmed) return;
    setActionError(null);
    try {
      await confirmQuote(activeId, quote.id);
      thread.reload();
    } catch (caught) {
      setActionError(apiErrorMessage(caught));
    }
  };

  return {
    pane,
    showInbox: () => setPane('inbox'),
    showThread: () => setPane('thread'),
    inboxStatus: inbox.status,
    inboxError: inbox.errorMessage,
    reloadInbox: inbox.reload,
    conversations: inbox.data ?? [],
    openConversation,
    threadStatus: thread.status,
    threadError: thread.errorMessage,
    reloadThread: thread.reload,
    thread: thread.data,
    draft,
    setDraft,
    send,
    isSending,
    confirm,
    actionError,
    attachPhoto: () => setActionError('Todavía no se pueden adjuntar fotos.'),
  };
}
