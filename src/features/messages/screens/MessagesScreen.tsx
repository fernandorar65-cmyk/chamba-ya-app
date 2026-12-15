import { Image } from 'expo-image';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { useMessages } from '@/features/messages/hooks/useMessages';
import type { ConversationSummary, ThreadMessage } from '@/features/messages/types/Conversation';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { formatSoles } from '@/shared/utils/formatSoles';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

export function MessagesScreen() {
  const messages = useMessages();
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const count = messages.conversations.length;

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        reserveBottomInset={false}
        fill
        scroll={false}
        footerDivider={false}
        header={
          <View style={styles.header}>
            <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
              Mensajes
            </AppText>
            <View style={styles.switcher}>
              <PaneButton label="Chat activo" selected={messages.pane === 'thread'} onPress={messages.showThread} />
              <PaneButton
                label={`Conversaciones (${count})`}
                selected={messages.pane === 'inbox'}
                onPress={messages.showInbox}
              />
            </View>
          </View>
        }
        footer={
          messages.pane === 'thread' && messages.thread ? (
            <View style={styles.composer}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Adjuntar foto"
                onPress={messages.attachPhoto}
                style={styles.attach}>
                <AppIcon name="camera" color={colors.onSurfaceVariant} size={typography.titleMd.fontSize} />
              </Pressable>
              <TextInput
                accessibilityLabel="Escribe un mensaje"
                value={messages.draft}
                onChangeText={messages.setDraft}
                placeholder="Escribe un mensaje..."
                placeholderTextColor={colors.onSurfaceVariant}
                style={styles.input}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Enviar"
                onPress={messages.send}
                disabled={messages.isSending}
                style={styles.send}>
                <AppIcon name="send" color={colors.onAccent} size={typography.titleMd.fontSize} />
              </Pressable>
            </View>
          ) : null
        }>
        {messages.actionError ? (
          <AppText variant="labelSm" tone="error">
            {messages.actionError}
          </AppText>
        ) : null}

        {messages.pane === 'inbox' ? (
          <Inbox
            status={messages.inboxStatus}
            errorMessage={messages.inboxError}
            onRetry={messages.reloadInbox}
            conversations={messages.conversations}
            onOpen={messages.openConversation}
          />
        ) : messages.inboxStatus === 'error' && messages.inboxError ? (
          <ErrorState message={messages.inboxError} onRetry={messages.reloadInbox} />
        ) : (
          <Thread
            inboxStatus={messages.inboxStatus}
            status={messages.threadStatus}
            errorMessage={messages.threadError}
            onRetry={messages.reloadThread}
            thread={messages.thread}
            onConfirm={messages.confirm}
            onNegotiate={() => messages.setDraft('Podemos acordar otro monto: ')}
          />
        )}
      </Screen>
    </KeyboardAvoidingView>
  );
}

function PaneButton({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={[styles.pane, selected ? styles.paneSelected : null]}>
      <AppText variant="labelSm" tone={selected ? 'onPrimary' : 'onSurfaceVariant'}>
        {label}
      </AppText>
    </Pressable>
  );
}

function Inbox({
  status,
  errorMessage,
  onRetry,
  conversations,
  onOpen,
}: {
  status: 'loading' | 'error' | 'ready';
  errorMessage: string | null;
  onRetry: () => void;
  conversations: readonly ConversationSummary[];
  onOpen: (conversationId: string) => void;
}) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  if (status === 'loading') return <LoadingState label="Cargando conversaciones…" />;
  if (status === 'error' && errorMessage) return <ErrorState message={errorMessage} onRetry={onRetry} />;
  if (conversations.length === 0) {
    return (
      <EmptyState
        title="Todavía no tienes conversaciones"
        message="Cuando contactes a un especialista, el chat aparece aquí."
      />
    );
  }
  return (
    <ScrollView contentContainerStyle={styles.list}>
      {conversations.map((conversation) => (
        <Pressable
          key={conversation.id}
          accessibilityRole="button"
          accessibilityLabel={conversation.participantName}
          onPress={() => onOpen(conversation.id)}
          style={styles.conversation}>
          <Image
            source={{ uri: conversation.photoUrl }}
            style={styles.avatar}
            accessibilityLabel={conversation.participantName}
          />
          <View style={styles.conversationCopy}>
            <View style={styles.conversationTitle}>
              <AppText variant="titleMd">{conversation.participantName}</AppText>
              <AppText variant="labelSm" tone="onSurfaceVariant">
                {conversation.sentAtLabel}
              </AppText>
            </View>
            <AppText variant="bodyMd" tone="onSurfaceVariant" numberOfLines={1}>
              {conversation.preview}
            </AppText>
          </View>
          {conversation.unreadCount > 0 ? (
            <View style={styles.unread}>
              <AppText variant="labelSm" tone="onAccent">
                {conversation.unreadCount}
              </AppText>
            </View>
          ) : null}
        </Pressable>
      ))}
    </ScrollView>
  );
}

function Thread({
  inboxStatus,
  status,
  errorMessage,
  onRetry,
  thread,
  onConfirm,
  onNegotiate,
}: {
  inboxStatus: 'loading' | 'error' | 'ready';
  status: 'loading' | 'error' | 'ready';
  errorMessage: string | null;
  onRetry: () => void;
  thread: ReturnType<typeof useMessages>['thread'];
  onConfirm: () => void;
  onNegotiate: () => void;
}) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  if (inboxStatus === 'loading' || status === 'loading') return <LoadingState label="Cargando el chat…" />;
  if (status === 'error' && errorMessage) return <ErrorState message={errorMessage} onRetry={onRetry} />;
  if (!thread) {
    return (
      <EmptyState title="Elige una conversación" message="En Conversaciones puedes abrir un chat para seguir hablando." />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.thread}>
      <View style={styles.peer}>
        <View style={styles.peerIdentity}>
          <Image source={{ uri: thread.summary.photoUrl }} style={styles.peerPhoto} accessibilityLabel={thread.summary.participantName} />
          <View>
            <AppText variant="labelLg">{thread.summary.participantName}</AppText>
            <AppText variant="labelSm" tone="success">
              {thread.summary.presenceLabel}
            </AppText>
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver perfil"
          onPress={() => router.push(`/workers/${thread.summary.workerId}`)}>
          <AppText variant="labelSm" tone="primary">
            Ver perfil
          </AppText>
        </Pressable>
      </View>
      {thread.messages.map((message) => (
        <Bubble key={message.id} message={message} />
      ))}
      {thread.quote ? (
        <View style={styles.quote}>
          <View style={styles.quoteTitle}>
            <AppText variant="labelSm" tone="primary">
              Cotización compartida
            </AppText>
            <AppText variant="titleMd" tone="primary">
              {formatSoles(thread.quote.amountSoles)}
            </AppText>
          </View>
          <AppText variant="bodyMd" tone="onSurfaceVariant">
            {thread.quote.description}
          </AppText>
          <View style={styles.quoteActions}>
            <Pressable accessibilityRole="button" accessibilityLabel="Acordar otro monto" onPress={onNegotiate} style={styles.negotiate}>
              <AppText variant="labelSm" align="center">
                Acordar otro monto
              </AppText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Confirmar trabajo"
              disabled={thread.quote.confirmed}
              onPress={onConfirm}
              style={styles.confirm}>
              <AppText variant="labelSm" tone="onAccent" align="center">
                {thread.quote.confirmed ? 'Trabajo confirmado' : 'Confirmar trabajo'}
              </AppText>
            </Pressable>
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}

function Bubble({ message }: { message: ThreadMessage }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const mine = message.author === 'member';
  return (
    <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleTheirs]}>
      <AppText variant="bodyMd" tone={mine ? 'onPrimary' : 'onSurface'}>
        {message.body}
      </AppText>
      <AppText variant="labelSm" tone={mine ? 'primaryContainer' : 'onSurfaceVariant'} align="right">
        {message.readLabel ? `${message.sentAtLabel} · ${message.readLabel}` : message.sentAtLabel}
      </AppText>
    </View>
  );
}

function createStyles(colors: AppColors) {
  const avatar = spacing.section + spacing.gutterLg;
  const peer = spacing.section + spacing.gutterSm;
  return StyleSheet.create({
    flex: { flex: 1 },
    header: { gap: spacing.gutterMd },
    switcher: {
      flexDirection: 'row',
      alignSelf: 'flex-start',
      gap: spacing.gutterXs,
      backgroundColor: colors.surfaceContainerLow,
      borderRadius: radius.full,
      padding: spacing.gutterXs,
    },
    pane: { borderRadius: radius.full, paddingHorizontal: spacing.gutterMd, paddingVertical: spacing.gutterXs },
    paneSelected: { backgroundColor: colors.primary },
    list: { gap: spacing.gutterSm },
    conversation: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterMd,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterMd,
    },
    avatar: { width: avatar, height: avatar, borderRadius: radius.full },
    conversationCopy: { flex: 1, gap: spacing.gutterXs },
    conversationTitle: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.gutterSm },
    unread: {
      minWidth: spacing.gutterLg + spacing.gutterXs,
      height: spacing.gutterLg + spacing.gutterXs,
      borderRadius: radius.full,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.gutterXs,
    },
    thread: { gap: spacing.gutterMd },
    peer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterMd,
    },
    peerIdentity: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm, flex: 1 },
    peerPhoto: { width: peer, height: peer, borderRadius: radius.full },
    bubble: { maxWidth: '82%', borderRadius: radius.lg, paddingHorizontal: spacing.gutterLg, paddingVertical: spacing.gutterMd, gap: spacing.gutterXs },
    bubbleMine: { alignSelf: 'flex-end', backgroundColor: colors.primary },
    bubbleTheirs: {
      alignSelf: 'flex-start',
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
    },
    quote: {
      alignSelf: 'flex-start',
      width: '88%',
      gap: spacing.gutterSm,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    quoteTitle: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.gutterSm },
    quoteActions: { flexDirection: 'row', gap: spacing.gutterSm },
    negotiate: {
      flex: 1,
      backgroundColor: colors.surfaceContainerLow,
      borderRadius: radius.md,
      paddingVertical: spacing.gutterSm,
      paddingHorizontal: spacing.gutterSm,
    },
    confirm: {
      flex: 1,
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingVertical: spacing.gutterSm,
      paddingHorizontal: spacing.gutterSm,
    },
    composer: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm },
    attach: {
      width: spacing.gutterXl + spacing.gutterLg,
      height: spacing.gutterXl + spacing.gutterLg,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
    input: {
      ...typography.bodyMd,
      flex: 1,
      color: colors.onSurface,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterLg,
      paddingVertical: spacing.gutterSm,
    },
    send: {
      width: spacing.gutterXl + spacing.gutterLg,
      height: spacing.gutterXl + spacing.gutterLg,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
    },
  });
}
