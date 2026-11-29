# Como continuar este projeto (instruções para o Claude do colega)

> Arquivo de passagem de trabalho. Pode ser apagado antes da entrega final.

## Contexto

- Trabalho: **Hands On Work VIII (UNIVALI, 2026.2, EaD)**, Etapa 2. Prazo: **30/11/2026 às 23h59**.
- Grupo: Guilherme Fugazza Bezerra, Henrique Juchimiuk Pereira, Kauan Morais Burger, Thiago Morais Ludvig.
- Tema: **Plataforma de Gestão de Voluntários para ONGs** (o relatório da Etapa 1 também tem trechos de um app de turismo "Descubra Itajaí", que **não** é o tema; não usar).
- O que a Etapa 2 pede (peso 4 de 10): aplicação mobile + testes + validação de um projeto **orientado a testes (TDD)**. Esta pasta é só o **aplicativo**; o relatório o grupo escreve à parte.
- A Etapa 1 cita React Native + TypeScript + Jest/React Native Testing Library. Backend (Spring Boot/PostgreSQL) ficou como trabalho futuro; o app guarda os dados no aparelho.

## O app (Conecta Voluntário)

Expo SDK 58, React Native 0.88, TypeScript, Expo Router, Jest 30 + `@testing-library/react-native` 14.

Dois perfis no mesmo app:
- **Voluntário**: lista de ações com busca e filtro por causa, detalhe com inscrição/cancelamento (regras de vaga, duplicidade e conflito de horário), lembrete por notificação local (24h antes, ou 1h antes), agenda, confirmação de presença por código de 6 letras ou QR code, histórico de horas e certificado em PDF.
- **ONG**: painel das próprias ações (próximas/encerradas), cadastro de nova ação com validação, liberar presença (gera código + QR code), escala de inscritos com marcação manual de presença.

Os dados de demonstração (ONGs e pessoas fictícias) são criados em `src/dados/estado-inicial.ts` com datas relativas ao momento em que o app abre. Sempre existe um "Mutirão de limpeza na Praia Brava" começando uns 20 min depois, com o voluntário inscrito, para demonstrar a presença.

### Estrutura

```
src/dominio/        regras de negócio puras (todas com teste *.test.ts ao lado)
src/dados/          estado inicial da demonstração (+ teste)
src/armazenamento/  repositório que salva o estado (localStorage do expo-sqlite)
src/contexto/       AppProvider/useApp: liga as regras à interface
src/components/     botão, chip, campo, cartões, ícone (SF Symbols/Material), avisos
src/screens/        corpo das telas (+ teste *.test.tsx de cada tela)
src/app/            rotas do Expo Router (só ligam tela e navegação)
src/testes/         fábricas de dados e renderComApp() para os testes de tela
docs/tdd/           saída do Jest de cada passo vermelho/verde (evidência do TDD)
```

## Comandos

Precisa de **Node 22** (a Testing Library 14 não roda no Node 20). Tem `.nvmrc`.

```bash
nvm use            # Node 22
npm install
npm test           # roda todos os testes (já força TZ=America/Sao_Paulo)
npm run test:cobertura
npx tsc --noEmit
npx expo start --ios   # abre no simulador com Expo Go
```

## Como estamos trabalhando (manter)

1. **TDD de verdade**: escreve o teste, roda e vê falhar, commita com `test: ... (vermelho)`; implementa o mínimo, roda e vê passar, commita com `feat: ... (verde)`. Salvar a saída em `docs/tdd/NN-nome-vermelho.txt` e `...-verde.txt` (`npx jest caminho 2>&1 | tee docs/tdd/...`). O histórico do git é evidência para o relatório (seção 5.1.4).
2. Commits em português, **sem** `Co-Authored-By` e sem rodapé de IA.
3. Textos do app em português, simples. Nada de travessão longo nem cara de texto gerado.

## Estado atual

Feito e testado (verde):
- [x] Todo o domínio: formatação, ações, inscrições, presença/QR, horas/certificado, lembretes, cadastro de ação, painel da ONG, repositório, dados iniciais (~90 testes)
- [x] Contexto `AppProvider`
- [x] Telas: escolha de perfil, lista de ações, detalhe da ação (16 testes)

Testes já escritos e commitados como **vermelho**, falta implementar (ver `src/screens/*.test.tsx`, os nomes de botões e textos que os testes procuram são o contrato):
- [ ] `src/screens/agenda.tsx` (export `Agenda`)
- [ ] `src/screens/confirmar-presenca.tsx` (export `ConfirmarPresenca`, com botão "Ler QR code" usando `CameraView` do expo-camera e `lerQrCode` do domínio)
- [ ] `src/screens/minhas-horas.tsx` (export `MinhasHoras`)
- [ ] `src/screens/certificado.tsx` (export `TelaCertificado`, usa `htmlDoCertificado` + `expo-print` `printToFileAsync` + `expo-sharing` `shareAsync`)
- [ ] `src/screens/perfil.tsx` (export `TelaPerfil`)
- [ ] `src/screens/painel-ong.tsx` (export `PainelOng`)
- [ ] `src/screens/gerenciar-acao.tsx` (export `GerenciarAcao`, QR com `react-native-qrcode-svg`)
- [ ] `src/screens/nova-acao.tsx` (export `NovaAcao`)

Depois das telas:
- [ ] Rotas em `src/app/` (hoje só tem um placeholder). Plano: `_layout.tsx` com `AppProvider` + `Stack`; `index.tsx` = escolha de perfil (redireciona se já tem perfil); grupo `(voluntario)` com `NativeTabs` (acoes, agenda, horas, perfil), cada aba com seu `Stack`; grupo `(ong)` com `NativeTabs` (painel, nova, conta). Serviços reais: `import 'expo-sqlite/localStorage/install'` e passar `globalThis.localStorage` para `criarRepositorio`; lembretes com `expo-notifications` (`scheduleNotificationAsync` com `identifier: lembrete-<acaoId>` e trigger `{ type: SchedulableTriggerInputTypes.DATE, date }`).
- [ ] Rodar no simulador iOS, conferir tudo e tirar prints de cada tela (pasta `prints/`).
- [ ] `npm run test:cobertura` e print do resultado (métrica de sucesso da Etapa 1).
- [ ] README do projeto (o que é, como rodar, como testar, prints).
- [ ] Validação: o template pede validação com usuários. Sugestão: 3 a 5 pessoas usam o app no Expo Go e respondem um formulário curto. **Não inventar resultados.**
- [ ] Repositório: https://github.com/GuilhermeFugazza/conecta-voluntario está **privado**. Para o professor ver, deixar público ou adicionar colaboradores (`gh repo edit --visibility public --accept-visibility-change-consequences`, decisão do grupo).
