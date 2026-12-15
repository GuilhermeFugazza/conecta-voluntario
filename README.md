# Conecta Voluntário

Português · [English](#english)

Aplicativo mobile para organizar o trabalho voluntário em ONGs de Itajaí e região. Ele junta as ações das
ONGs num só lugar e cuida da inscrição, do lembrete, da confirmação de presença e do certificado de horas.

Trabalho da disciplina **Hands On Work VIII** (UNIVALI, 2026.2), Etapa 2: aplicação mobile desenvolvida
com **TDD** (desenvolvimento orientado a testes).

Grupo: Guilherme Fugazza Bezerra, Henrique Juchimiuk Pereira, Kauan Morais Burger e Thiago Morais Ludvig.

<p>
  <img src="docs/telas/inicio.jpg" width="260" alt="Tela inicial do voluntário: a próxima ação em destaque, com contagem regressiva e o botão Confirmar presença, o total de horas e a agenda">
  <img src="docs/telas/buscar.jpg" width="260" alt="Busca de ações com filtro por causa: cada ação mostra a data, a ONG, o local e as vagas, ou o aviso de lotada">
  <img src="docs/telas/horas.jpg" width="260" alt="Horas voluntárias: o tempo doado e a lista de certificados, um por ação">
</p>

<sub>Telas da versão web do app (o mesmo código), na largura de um iPhone, com os dados de demonstração.</sub>

## O problema

Muitas ONGs divulgam ações voluntárias por grupos de mensagem e controlam inscrições e presença em
planilhas ou papel. Com isso, falta controle de vagas, o voluntário esquece o dia, a ONG não sabe quem
realmente apareceu e o voluntário fica sem um comprovante das horas que doou (que serve, por exemplo,
para horas complementares da faculdade).

O Conecta Voluntário resolve isso com dois perfis no mesmo app: **voluntário** e **ONG**.

## Funcionalidades

**Voluntário**

- Lista de ações com busca por texto e filtro por causa (educação, meio ambiente, animais, assistência
  social e saúde).
- Detalhe da ação com inscrição e cancelamento. O app não deixa se inscrever em ação lotada, já começada,
  repetida ou no mesmo horário de outra ação.
- Lembrete por notificação no aparelho 24 horas antes da ação (ou 1 hora antes, se a inscrição for em
  cima da hora).
- Tela inicial com a próxima ação em destaque (com contagem regressiva), o total de horas e o resto da agenda.
- Busca de ações numa aba própria.
- Confirmação de presença digitando o código de 6 letras da ONG ou lendo o QR code com a câmera.
- Histórico de horas e certificado em PDF com código de validação, pronto para compartilhar.

**ONG**

- Painel com as próximas ações e as encerradas, mostrando as vagas preenchidas.
- Cadastro de nova ação com validação de cada campo.
- Liberação da presença no dia (gera o código e o QR code).
- Escala de inscritos, com marcação manual de presença.

Os dados de demonstração (ONGs, ações e pessoas fictícias) são criados na primeira vez que o app abre,
com datas relativas ao dia de hoje. Sempre existe um "Mutirão de limpeza na Praia Brava" começando uns
20 minutos depois, para dar para testar a presença na hora. Os dados ficam salvos só no aparelho; a tela
de perfil tem um botão para restaurar a demonstração.

## Tecnologias

- [Expo](https://docs.expo.dev) SDK 58, [React Native](https://reactnative.dev) 0.88 e TypeScript
- Expo Router (navegação por arquivos, com abas nativas)
- expo-sqlite (armazenamento local), expo-notifications (lembretes), expo-camera (QR code),
  expo-print e expo-sharing (certificado em PDF), react-native-qrcode-svg
- [Jest](https://jestjs.io) 30 e [React Native Testing Library](https://callstack.github.io/react-native-testing-library/) 14

A versão com servidor (Spring Boot e PostgreSQL, como previsto na Etapa 1) fica como trabalho futuro.

## Arquitetura

O código é separado em camadas, e as regras de negócio não dependem da interface:

```
src/dominio/        regras de negócio puras (vagas, inscrição, presença, horas, certificado, lembretes...)
src/dados/          dados iniciais da demonstração
src/armazenamento/  repositório que salva e carrega o estado do app
src/contexto/       AppProvider/useApp: liga as regras à interface
src/servicos/       implementações reais: localStorage do expo-sqlite, notificações e relógio
src/components/     componentes visuais reaproveitados (botão, campo, cartões, avisos)
src/screens/        telas (cada uma com o seu teste)
src/app/            rotas do Expo Router, que só ligam as telas à navegação
src/testes/         fábricas de dados e renderComApp() para os testes de tela
```

Nos testes, o contexto recebe serviços falsos (armazenamento em memória, relógio parado e lembretes
simulados). No app, recebe os serviços reais de `src/servicos/`.

## Como rodar

Precisa do **Node 22 ou mais novo** (tem `.nvmrc` no projeto).

```bash
npm install
npx expo start
```

Depois é só ler o QR code com o app **Expo Go** no celular (Android ou iPhone). No Mac também dá para
abrir no simulador com `npx expo start --ios`.

Roteiro rápido para ver a presença funcionando:

1. Entre como **ONG**, abra o "Mutirão de limpeza na Praia Brava" e toque em **Liberar presença**.
   Anote o código.
2. Vá em **Conta > Trocar de perfil** e entre como **voluntário**.
3. Na aba **Início**, toque em **Confirmar presença** e digite o código.
4. Veja as horas somadas em **Horas** e abra o certificado.

## Como testar

```bash
npm test                 # todos os testes
npm run test:cobertura   # testes com a tabela de cobertura
npm run typecheck        # checagem de tipos do TypeScript
```

Resultado atual: **21 suítes e 140 testes passando**, com **93% de cobertura** de linhas.

| Pasta | Linhas cobertas |
| --- | --- |
| dominio | 100% |
| armazenamento | 100% |
| dados | 100% |
| components | 92% |
| screens | 87% |
| contexto | 86% |

As pastas `src/app/`, `src/navegacao/` e `src/servicos/` ficam fora da cobertura porque só ligam o app
aos módulos nativos (navegação, notificações e banco local), que não existem no ambiente do Jest. Elas
foram verificadas gerando o pacote do app para Android e iOS (`npx expo export`) e rodando
`npx expo-doctor`.

A saída completa da entrega da disciplina, quando eram 135 testes, está em
[`docs/evidencias/`](docs/evidencias): lista de todos os testes, tabela de cobertura e histórico do git.

> Na primeira execução, o Jest ainda não tem cache e cada arquivo precisa ser convertido, o que pode
> levar mais de um minuto. Da segunda vez em diante a suíte roda em poucos segundos.

Tipos de teste:

- **Unitários**, nas regras de domínio (`src/dominio/*.test.ts`): datas e máscaras, vagas e filtros,
  inscrição e conflito de horário, presença e QR code, horas e certificado, lembretes, cadastro de ação,
  painel da ONG.
- **De integração**, no repositório e nos dados iniciais, que testam a gravação e leitura do estado.
- **De interface**, nas telas (`src/screens/*.test.tsx`), com a React Native Testing Library: o teste
  renderiza a tela com o contexto real do app e interage como o usuário (digita, toca nos botões) e
  confere o que aparece.

## Como o TDD foi feito

Cada funcionalidade seguiu o ciclo vermelho, verde e refatoração:

1. **Vermelho:** escrever o teste do comportamento esperado, rodar e ver falhar. Commit `test: ... (vermelho)`.
2. **Verde:** escrever o mínimo de código para o teste passar. Commit `feat: ... (verde)`.
3. **Refatorar** com os testes passando.

A saída do Jest de cada passo foi salva em [`docs/tdd/`](docs/tdd) (`NN-nome-vermelho.txt` e
`NN-nome-verde.txt`), e o histórico do git mostra os pares de commits na ordem em que foram feitos:

```
4ccadcd test: formatação de datas, horas, durações e máscaras (vermelho)
f99ebf9 feat: implementa formatação de datas e máscaras (verde)
3a410a3 test: regras de vagas, situação e filtro das ações (vermelho)
523a771 feat: implementa vagas, situação e filtro das ações (verde)
a31b53e test: inscrição, cancelamento e agenda do voluntário (vermelho)
5fae722 feat: implementa inscrição, cancelamento e agenda (verde)
b2e31a8 test: liberação e confirmação de presença por código e QR code (vermelho)
d4b7956 feat: implementa liberação e confirmação de presença (verde)
...
```

Exemplo (presença): no passo vermelho, a suíte `presenca.test.ts` falhava porque o módulo
`./presenca` ainda não existia ([04-presenca-vermelho.txt](docs/tdd/04-presenca-vermelho.txt)). No
passo verde, os 18 testes passaram ([04-presenca-verde.txt](docs/tdd/04-presenca-verde.txt)).

Nas telas, os testes também definem o contrato da interface: os textos, os nomes dos botões
(acessibilidade) e o que cada tela chama na navegação.

## Licença

Veja [LICENSE](LICENSE).

## English

**Conecta Voluntário** is a mobile app that helps NGOs in Itajaí, Brazil, run volunteer work. It puts every
action in one place and handles sign-up, reminders, check-in and a certificate of volunteer hours.

Built for the Hands On Work VIII course at UNIVALI (2026) with **test-driven development**: each feature
has a red commit (a failing test) followed by a green commit (the code that makes it pass).

- **Two profiles in one app.** Volunteers browse actions, sign up, get a reminder, check in with a 6-letter
  code or a QR code, and share a PDF certificate. NGOs create actions, open check-in on the day and mark
  attendance.
- **Rules first.** Business rules are plain TypeScript with no UI dependency. Screens get real or fake
  services through a context, so tests run with in-memory storage and a frozen clock.
- **Tests:** 21 suites and 140 tests with Jest and React Native Testing Library, 93% line coverage. Screen
  tests render the screen and act like the user: type, tap, and check what shows up.
- **Demo data only.** Fictional NGOs, actions and people are created on first launch and stay on the device.

**Stack:** Expo SDK 58, React Native, TypeScript, Expo Router, expo-sqlite, expo-notifications, expo-camera,
expo-print.

**Run it** (Node 22 or newer):

```bash
npm install
npx expo start   # scan the QR code with the Expo Go app
npm test         # run the test suite
```

**Team:** Guilherme Fugazza, Henrique Juchimiuk, Kauan Morais Burger and Thiago Morais Ludvig.
