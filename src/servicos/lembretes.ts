import * as Notifications from 'expo-notifications';

import type { ServicoDeLembretes } from '@/contexto/app-contexto';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function identificador(acaoId: string) {
  return `lembrete-${acaoId}`;
}

async function temPermissao() {
  const atual = await Notifications.getPermissionsAsync();
  if (atual.granted) return true;
  if (!atual.canAskAgain) return false;
  const pedido = await Notifications.requestPermissionsAsync();
  return pedido.granted;
}

/** Lembretes como notificações locais, agendadas no próprio aparelho. */
export const lembretesDoAparelho: ServicoDeLembretes = {
  async agendar(acao, lembrete) {
    if (!(await temPermissao())) return;
    await Notifications.cancelScheduledNotificationAsync(identificador(acao.id)).catch(() => {});
    await Notifications.scheduleNotificationAsync({
      identifier: identificador(acao.id),
      content: { title: lembrete.titulo, body: lembrete.corpo, data: { acaoId: acao.id } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: lembrete.quando },
    });
  },
  async cancelar(acaoId) {
    await Notifications.cancelScheduledNotificationAsync(identificador(acaoId));
  },
};
