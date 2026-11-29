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

## Atualização (29/11/2026, tarde)

- [x] Passo 1: as 8 telas estão implementadas (commit `9d4196c`, saída em `docs/tdd/11-telas-restantes-verde.txt`).
- [x] Passo 2: rotas do Expo Router e serviços reais em `src/servicos/` (commit `079396f`). Bundle de Android e iOS gerado sem erro com `npx expo export` e `npx expo-doctor` passando nas 20 checagens. **Ainda não foi aberto num aparelho.**
- [x] Passo 3 (parte de texto): `docs/evidencias/` tem a lista dos 128 testes, a tabela de cobertura (93% das linhas) e o `git log`. Faltam os prints do app rodando.
- [x] Passo 4: README novo.
- [ ] Passos 3 (prints), 5, 6 e 7 continuam com o grupo.
- `testTimeout` do Jest subiu para 30 s: sem cache, o primeiro teste de cada suíte de tela passava de 5 s. Se a primeira execução ainda der timeout, é só rodar de novo.

O texto abaixo é o estado antes dessa atualização.

## Estado atual (parado em 29/11/2026)

Último commit: testes das 8 telas restantes escritos e falhando (vermelho). `npm test` hoje: 106 testes passando + 8 suítes de tela falhando porque os arquivos das telas ainda não existem. **Isso é esperado**: o próximo passo é o "verde" delas.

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

## O que falta, em ordem, até a entrega

### Passo 1. Implementar as 8 telas (fase verde)

Os testes em `src/screens/*.test.tsx` são o contrato: textos, nomes de botões (`accessibilityLabel`) e props precisam bater exatamente. Seguir o padrão das telas já prontas (`lista-acoes.tsx`, `detalhe-acao.tsx`): usar `useApp()`, componentes de `src/components/` e cores de `useCores()`. Rodar `npx jest src/screens/<tela>.test.tsx` até ficar verde, salvar em `docs/tdd/11-telas-restantes-verde.txt` e commitar `feat: ... (verde)`.

Resumo do que cada teste espera:
- **Agenda** (`onAbrirAcao`, `onConfirmarPresenca`, `onExplorar`): itens de `agendaDoVoluntario`, cada um com o texto `"Hoje · 10:30"` (`formatarDiaRelativo` + `formatarHora`); botão "Confirmar presença" só quando `presencaDisponivel` e sem presença; vazio: "Sua agenda está vazia" + botão "Ver ações".
- **ConfirmarPresenca** (`acaoId`, `onConcluido`): campo com rótulo "Código de presença", botão "Confirmar", botão "Ler QR code" (abre `CameraView` com `barcodeScannerSettings={{ barcodeTypes: ['qr'] }}`, lê com `lerQrCode`); erro com `mensagemDoErroPresenca`; sucesso: "Presença confirmada!", "3h foram somadas ao seu histórico." (`formatarDuracao`) e botão "Ver minhas horas".
- **MinhasHoras** (`onAbrirCertificado`): total com `formatarDuracao(historico.totalMin)` ("7h30"), "em 3 ações"; cada participação é um botão cujo nome contém o título; vazio: "Você ainda não tem horas registradas".
- **TelaCertificado** (`acaoId`): texto de `gerarCertificado` ("Certificamos que ..."), código `CV-...` num `Text` próprio; botão "Compartilhar PDF" chama `Print.printToFileAsync({ html: htmlDoCertificado(c) })` e `Sharing.shareAsync(uri, { mimeType: 'application/pdf' })`; sem presença: "Certificado indisponível". Se o teste do PDF falhar por causa da promessa, usar `await waitFor(...)` no teste.
- **TelaPerfil** (`onSair`): campo "Seu nome no certificado", botão "Salvar nome" mostra "Nome atualizado."; botão "Trocar de perfil" chama `sair()` e `onSair()`; também um botão "Restaurar dados de demonstração" (`restaurarDemonstracao`).
- **PainelOng** (`onAbrirAcao`): usa `acoesDaOng`; seções "Próximas ações" e "Ações encerradas"; cada ação é botão com o título no nome e o texto "7 de 15 vagas preenchidas".
- **GerenciarAcao** (`acaoId`): botão "Liberar presença" (só se `presencaDisponivel` e sem código); depois mostra o código num `Text` com `testID="codigo-presenca"` e o QR (`react-native-qrcode-svg`, `value={conteudoDoQrCode(acao)}`); fora da janela: texto com "a partir de 30 minutos antes do início"; "Escala (7 inscritos)" com `escalaDaAcao`, cada linha é botão "Nome, aguardando" / "Nome, presente" que chama `alternarPresenca`. O voluntário do app pode estar com nome vazio: mostrar "Voluntário do app".
- **NovaAcao** (`onCriada`): campos com rótulo "Título", "Descrição", "Local", "Data" (máscara `aplicarMascaraData`), "Horário" (`aplicarMascaraHora`), "Vagas"; chips de causa (nomes de `CAUSAS`) e de duração (`OPCOES_DE_DURACAO` com `formatarDuracao`, ex.: "3h"); botão "Publicar ação" chama `criarAcao(form)` e mostra os erros de cada campo; sucesso chama `onCriada(acao.id)`.

### Passo 2. Rotas e serviços reais

Hoje `src/app/` só tem um placeholder. Criar:

```
src/app/_layout.tsx                  AppProvider (serviços reais) + ThemeProvider + Stack (headerShown false nos grupos)
src/app/index.tsx                    EscolhaPerfil; se estado.perfil existe, <Redirect> para /acoes ou /painel
src/app/(voluntario)/_layout.tsx     NativeTabs: acoes, agenda, horas, perfil
src/app/(voluntario)/acoes/_layout.tsx + index.tsx (ListaAcoes) + [id].tsx (DetalheAcao) + presenca/[id].tsx
src/app/(voluntario)/agenda/_layout.tsx + index.tsx (Agenda) + [id].tsx + presenca/[id].tsx
src/app/(voluntario)/horas/_layout.tsx + index.tsx (MinhasHoras) + certificado/[id].tsx
src/app/(voluntario)/perfil/_layout.tsx + index.tsx (TelaPerfil, onSair -> router.replace('/'))
src/app/(ong)/_layout.tsx            NativeTabs: painel, nova, conta
src/app/(ong)/painel/_layout.tsx + index.tsx (PainelOng) + [id].tsx (GerenciarAcao)
src/app/(ong)/nova/_layout.tsx + index.tsx (NovaAcao, onCriada -> router.push(`/painel/${id}`))
src/app/(ong)/conta/_layout.tsx + index.tsx (TelaPerfil)
```

- Cada `_layout.tsx` de aba é um `Stack` com título grande (`headerLargeTitleEnabled: true` no SDK 58).
- Ícones das abas: `<NativeTabs.Trigger.Icon sf="..." md="..." />` (ex.: `magnifyingglass`/`search`, `calendar`/`calendar_month`, `rosette`/`workspace_premium`, `person.crop.circle`/`account_circle`, `list.bullet.rectangle`/`dashboard`, `plus.circle`/`add_circle`, `building.2`/`apartment`).
- Rotas só leem params (`useLocalSearchParams`) e passam callbacks de navegação (`router.push`) para as telas.
- Serviços reais (criar `src/servicos/`):
  - armazenamento: `import 'expo-sqlite/localStorage/install'` e `criarRepositorio(globalThis.localStorage)`;
  - relógio: `() => new Date()`;
  - lembretes: `expo-notifications` com `requestPermissionsAsync()`, `setNotificationHandler` (`shouldShowBanner`, `shouldShowList`, `shouldPlaySound`), `scheduleNotificationAsync({ identifier: 'lembrete-' + acao.id, content: { title, body }, trigger: { type: SchedulableTriggerInputTypes.DATE, date: lembrete.quando } })` e `cancelScheduledNotificationAsync('lembrete-' + acaoId)`.
- Rodar `npx tsc --noEmit` e `npm test` (tudo verde) e commitar.

### Passo 3. Rodar e tirar prints

- `npx expo start --ios` (simulador) ou Expo Go no celular. Se der problema de dependência: `npx expo-doctor` e `npx expo install --fix`.
- Prints (pasta `prints/`): escolha de perfil; lista de ações; filtro por causa; detalhe antes e depois da inscrição; ação lotada; agenda; confirmação de presença (erro e sucesso); minhas horas; certificado e PDF; painel da ONG; nova ação com erros; gerenciar ação com código e QR; escala com presença marcada.
- Fluxo bom para demonstrar a presença: entrar como ONG, abrir o Mutirão da Praia Brava, "Liberar presença", anotar o código; trocar de perfil para voluntário, Agenda, "Confirmar presença", digitar o código; ver as horas subirem em "Horas".
- `npm run test:cobertura` e print da tabela de cobertura e da lista de testes passando (`npx jest --verbose`).
- Print do histórico do git (`git log --oneline`) mostrando os pares vermelho/verde.

### Passo 4. README

README.md com: o que é, problema da comunidade, funcionalidades, tecnologias, como rodar, como testar, como o TDD foi feito (link para `docs/tdd/` e para o histórico de commits) e os prints. Trocar o README padrão do Expo.

### Passo 5. Validação com usuários (não inventar dados)

- 3 a 5 pessoas (de preferência voluntários e alguém de ONG) usam o app no Expo Go seguindo um roteiro: achar uma ação, se inscrever, confirmar presença com código, ver o certificado; e, como ONG, cadastrar uma ação.
- Formulário curto (Google Forms): conseguiu concluir cada tarefa? (sim/não); facilidade de 1 a 5; o lembrete ajudaria?; o certificado resolve a comprovação de horas?; sugestões.
- Guardar os resultados reais para a seção 5.1.3 do relatório.

### Passo 6. Repositório

- https://github.com/GuilhermeFugazza/conecta-voluntario está **privado**. Para o professor abrir pelo link do relatório: `gh repo edit --visibility public --accept-visibility-change-consequences` (o grupo decide) ou adicionar colaboradores.
- Apagar este `CONTINUAR.md` antes de entregar, se o grupo preferir.

### Passo 7. Entrega da Etapa 2 (grupo)

- **Relatório** no template (todas as seções, mesma formatação, texto próprio):
  - corrigir as seções da Etapa 1 que falam do "Descubra Itajaí" (1 Introdução, 2 Geração de Ideia, 4.1.1.x Exemplos de problemas, 4.1.2.1, 4.1.3 Escopo, 4.1.4 Stakeholders, 4.1.5 Atividades, 4.1.7 Métricas) para o tema de voluntários/ONGs;
  - 5.1.1 Elaboração da aplicação (requisitos, arquitetura em camadas domínio/contexto/telas, ferramentas) com prints;
  - 5.1.2 Elaboração dos testes (tipos: unitários no domínio, de integração com o contexto e de interface com a Testing Library; ferramentas: Jest e React Native Testing Library) com print da execução e da cobertura;
  - 5.1.3 Validação (dados reais do passo 5, testes em simulador/celular);
  - 5.1.4 Ciclo TDD (exemplo real de vermelho e verde de `docs/tdd/` e do `git log`);
  - 6 Scrum: atualizar o ClickUp com as sprints da Etapa 2 (backlog, releases e sprints) e colocar link/prints;
  - 7.2 Vídeo da Etapa 2; 8 Conclusão com os resultados da Etapa 2; 9 Referências (incluir documentação do Expo, React Native, Jest, Testing Library e Beck, *TDD: Desenvolvimento guiado por testes*).
- **Vídeo** de no máximo 3 minutos só com os resultados da Etapa 2 (demonstração do app + testes rodando), no YouTube como "Não listado", link na seção 7.2.
- **Postagem**: um único PDF em Atividades Avaliativas (Etapa 2), sem zip; e na aba CURRICULARIZAÇÃO DA EXTENSÃO, item EVIDÊNCIAS: o mesmo PDF + o **arquivo** do vídeo (não o link) + nome completo de todos os integrantes.
- Prazo: **30/11/2026 até 23h59**.
