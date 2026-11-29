import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CabecalhoTela } from '@/components/cabecalho-tela';
import { CampoTexto } from '@/components/campo-texto';
import { Chip } from '@/components/chip';
import { useApp } from '@/contexto/app-contexto';
import { CAUSAS } from '@/dominio/acoes';
import {
  formularioVazio,
  OPCOES_DE_DURACAO,
  type ErrosFormulario,
  type FormNovaAcao,
} from '@/dominio/cadastro-acao';
import { aplicarMascaraData, aplicarMascaraHora, formatarDuracao } from '@/dominio/formatacao';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onCriada: (acaoId: string) => void;
};

function Grupo({ rotulo, erro, children }: { rotulo: string; erro?: string; children: React.ReactNode }) {
  const cores = useCores();
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: cores.texto, fontSize: 14, fontWeight: '600' }}>{rotulo}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{children}</View>
      {erro ? <Text style={{ color: cores.erro, fontSize: 13 }}>{erro}</Text> : null}
    </View>
  );
}

export function NovaAcao({ onCriada }: Props) {
  const cores = useCores();
  const { criarAcao } = useApp();
  const [form, setForm] = useState<FormNovaAcao>(formularioVazio);
  const [erros, setErros] = useState<ErrosFormulario>({});

  function mudar<K extends keyof FormNovaAcao>(campo: K, valor: FormNovaAcao[K]) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
    setErros((atuais) => ({ ...atuais, [campo]: undefined }));
  }

  function publicar() {
    const resultado = criarAcao(form);
    if (!resultado.ok) {
      setErros(resultado.erros);
      return;
    }
    setForm(formularioVazio());
    setErros({});
    onCriada(resultado.acao.id);
  }

  const temErros = Object.values(erros).some(Boolean);

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 48 }}>
      <CabecalhoTela titulo="Nova ação" subtitulo="Ela aparece na hora para os voluntários do app." />

      <CampoTexto
        rotulo="Título"
        placeholder="Ex.: Mutirão de limpeza da praia"
        value={form.titulo}
        onChangeText={(t) => mudar('titulo', t)}
        erro={erros.titulo}
      />

      <Grupo rotulo="Causa" erro={erros.causa}>
        {CAUSAS.map((c) => (
          <Chip
            key={c.id}
            rotulo={c.nome}
            cor={cores.causa[c.id]}
            selecionado={form.causa === c.id}
            onPress={() => mudar('causa', c.id)}
          />
        ))}
      </Grupo>

      <CampoTexto
        rotulo="Descrição"
        placeholder="O que o voluntário vai fazer, o que levar..."
        value={form.descricao}
        onChangeText={(t) => mudar('descricao', t)}
        multiline
        style={{ minHeight: 96, textAlignVertical: 'top' }}
        erro={erros.descricao}
      />

      <CampoTexto
        rotulo="Local"
        placeholder="Endereço ou ponto de encontro"
        value={form.local}
        onChangeText={(t) => mudar('local', t)}
        erro={erros.local}
      />

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 3 }}>
          <CampoTexto
            rotulo="Data"
            placeholder="DD/MM/AAAA"
            keyboardType="number-pad"
            value={form.data}
            onChangeText={(t) => mudar('data', aplicarMascaraData(t))}
            erro={erros.data}
          />
        </View>
        <View style={{ flex: 2 }}>
          <CampoTexto
            rotulo="Horário"
            placeholder="HH:MM"
            keyboardType="number-pad"
            value={form.hora}
            onChangeText={(t) => mudar('hora', aplicarMascaraHora(t))}
            erro={erros.hora}
          />
        </View>
      </View>

      <Grupo rotulo="Duração" erro={erros.duracaoMin}>
        {OPCOES_DE_DURACAO.map((minutos) => (
          <Chip
            key={minutos}
            rotulo={formatarDuracao(minutos)}
            selecionado={form.duracaoMin === minutos}
            onPress={() => mudar('duracaoMin', minutos)}
          />
        ))}
      </Grupo>

      <CampoTexto
        rotulo="Vagas"
        placeholder="Quantos voluntários"
        keyboardType="number-pad"
        value={form.vagas}
        onChangeText={(t) => mudar('vagas', t.replace(/\D/g, ''))}
        erro={erros.vagas}
      />

      {temErros ? <Aviso tipo="erro" texto="Confira os campos marcados." /> : null}

      <Botao titulo="Publicar ação" onPress={publicar} />
    </ScrollView>
  );
}
