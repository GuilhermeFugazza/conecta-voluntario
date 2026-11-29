import { NativeTabs } from 'expo-router/native-tabs';

import { useCores } from '@/hooks/use-cores';

export default function AbasDaOng() {
  const cores = useCores();
  return (
    <NativeTabs tintColor={cores.primaria}>
      <NativeTabs.Trigger name="painel">
        <NativeTabs.Trigger.Icon sf="list.bullet.rectangle" md="dashboard" />
        <NativeTabs.Trigger.Label>Painel</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="nova">
        <NativeTabs.Trigger.Icon sf="plus.circle" md="add_circle" />
        <NativeTabs.Trigger.Label>Nova ação</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="conta">
        <NativeTabs.Trigger.Icon sf="building.2" md="apartment" />
        <NativeTabs.Trigger.Label>Conta</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
