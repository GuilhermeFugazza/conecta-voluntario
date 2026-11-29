import type { Acao, EstadoApp, Inscricao, Ong, Voluntario } from '@/dominio/tipos';

// ONGs e pessoas fictícias, só para demonstrar o app funcionando.

const ONGS: Ong[] = [
  { id: 'ong-mar-limpo', nome: 'Associação Mar Limpo', cidade: 'Itajaí' },
  { id: 'ong-patas', nome: 'Projeto Patas Amigas', cidade: 'Itajaí' },
  { id: 'ong-ler', nome: 'Instituto Ler Juntos', cidade: 'Itajaí' },
  { id: 'ong-rede', nome: 'Rede Solidária Cordeiros', cidade: 'Itajaí' },
  { id: 'ong-saude', nome: 'Grupo Saúde em Ação', cidade: 'Itajaí' },
];

const OUTROS_VOLUNTARIOS: Voluntario[] = [
  'Bruno Lima',
  'Carla Dias',
  'Diego Martins',
  'Elisa Rocha',
  'Fábio Costa',
  'Gabriela Nunes',
  'Heitor Alves',
  'Isabela Prado',
  'João Pereira',
  'Larissa Melo',
].map((nome, i) => ({ id: `vol-${i + 2}`, nome }));

const EU: Voluntario = { id: 'vol-eu', nome: '' };

function diaRelativo(agora: Date, dias: number, horas: number, minutos = 0) {
  return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + dias, horas, minutos);
}

/** Daqui a uns 20 minutos, arredondado para cima em múltiplos de 5. */
function daquiAPouco(agora: Date) {
  const cincoMin = 5 * 60_000;
  const alvo = agora.getTime() + 20 * 60_000;
  return new Date(Math.ceil(alvo / cincoMin) * cincoMin);
}

export function criarEstadoInicial(agora: Date): EstadoApp {
  const acoes: Acao[] = [
    {
      id: 'acao-limpeza-brava',
      ongId: 'ong-mar-limpo',
      titulo: 'Mutirão de limpeza na Praia Brava',
      causa: 'meio-ambiente',
      descricao:
        'Recolhimento de plástico, bitucas e outros resíduos na faixa de areia. A associação leva luvas e sacos, é só trazer protetor solar e garrafinha de água.',
      local: 'Praia Brava, Itajaí',
      inicio: daquiAPouco(agora).toISOString(),
      duracaoMin: 180,
      vagas: 15,
    },
    {
      id: 'acao-contacao',
      ongId: 'ong-ler',
      titulo: 'Contação de histórias na biblioteca comunitária',
      causa: 'educacao',
      descricao:
        'Leitura em voz alta e brincadeiras com crianças de 4 a 8 anos. Não precisa de experiência, o instituto passa as histórias antes.',
      local: 'Biblioteca comunitária, bairro São Vicente',
      inicio: diaRelativo(agora, 2, 15).toISOString(),
      duracaoMin: 90,
      vagas: 8,
    },
    {
      id: 'acao-reforco',
      ongId: 'ong-ler',
      titulo: 'Reforço escolar de matemática',
      causa: 'educacao',
      descricao: 'Apoio a alunos do 6º ao 9º ano com lista de exercícios preparada pelos professores.',
      local: 'Escola básica do bairro Cordeiros',
      inicio: diaRelativo(agora, 3, 14).toISOString(),
      duracaoMin: 120,
      vagas: 4,
    },
    {
      id: 'acao-feira-adocao',
      ongId: 'ong-patas',
      titulo: 'Feira de adoção de cães e gatos',
      causa: 'animais',
      descricao:
        'Ajuda para montar a feira, passear com os cachorros e conversar com as famílias interessadas em adotar.',
      local: 'Praça Vidal Ramos, Centro',
      inicio: diaRelativo(agora, 4, 9).toISOString(),
      duracaoMin: 240,
      vagas: 12,
    },
    {
      id: 'acao-agasalhos',
      ongId: 'ong-rede',
      titulo: 'Triagem da campanha do agasalho',
      causa: 'assistencia-social',
      descricao: 'Separar por tamanho as roupas doadas e montar os kits que vão para as famílias cadastradas.',
      local: 'Salão da Rede Solidária, bairro Cordeiros',
      inicio: diaRelativo(agora, 5, 9).toISOString(),
      duracaoMin: 240,
      vagas: 15,
    },
    {
      id: 'acao-sopao',
      ongId: 'ong-rede',
      titulo: 'Sopão comunitário',
      causa: 'assistencia-social',
      descricao: 'Preparo e distribuição de sopa para pessoas em situação de rua.',
      local: 'Cozinha da paróquia, Centro',
      inicio: diaRelativo(agora, 6, 18).toISOString(),
      duracaoMin: 150,
      vagas: 10,
    },
    {
      id: 'acao-vacinacao',
      ongId: 'ong-saude',
      titulo: 'Apoio na campanha de vacinação',
      causa: 'saude',
      descricao: 'Recepção e organização da fila. A parte de saúde fica com a equipe da unidade.',
      local: 'Unidade de saúde do bairro Fazenda',
      inicio: diaRelativo(agora, 7, 8).toISOString(),
      duracaoMin: 240,
      vagas: 6,
    },
    {
      id: 'acao-plantio',
      ongId: 'ong-mar-limpo',
      titulo: 'Plantio de mudas nativas no Saco da Fazenda',
      causa: 'meio-ambiente',
      descricao: 'Plantio de mudas de restinga e retirada de lixo do entorno. Use roupa que pode sujar.',
      local: 'Saco da Fazenda, Itajaí',
      inicio: diaRelativo(agora, 9, 8, 30).toISOString(),
      duracaoMin: 180,
      vagas: 20,
    },
    // ações que já aconteceram (para o histórico de horas)
    {
      id: 'acao-molhes',
      ongId: 'ong-mar-limpo',
      titulo: 'Limpeza dos molhes',
      causa: 'meio-ambiente',
      descricao: 'Retirada de lixo entre as pedras dos molhes.',
      local: 'Molhes da Barra, Itajaí',
      inicio: diaRelativo(agora, -12, 8).toISOString(),
      duracaoMin: 180,
      vagas: 15,
    },
    {
      id: 'acao-banho-abrigo',
      ongId: 'ong-patas',
      titulo: 'Banho solidário no abrigo',
      causa: 'animais',
      descricao: 'Banho e escovação dos animais do abrigo antes da feira de adoção.',
      local: 'Abrigo do Projeto Patas Amigas',
      inicio: diaRelativo(agora, -20, 9).toISOString(),
      duracaoMin: 120,
      vagas: 8,
    },
    {
      id: 'acao-oficina-leitura',
      ongId: 'ong-ler',
      titulo: 'Oficina de leitura para crianças',
      causa: 'educacao',
      descricao: 'Oficina com jogos de palavras e leitura compartilhada.',
      local: 'Biblioteca comunitária, bairro São Vicente',
      inicio: diaRelativo(agora, -5, 14).toISOString(),
      duracaoMin: 150,
      vagas: 6,
    },
    {
      id: 'acao-reciclaveis',
      ongId: 'ong-mar-limpo',
      titulo: 'Coleta de recicláveis no Centro',
      causa: 'meio-ambiente',
      descricao: 'Coleta seletiva porta a porta com os comerciantes da região central.',
      local: 'Rua Hercílio Luz, Centro',
      inicio: diaRelativo(agora, -30, 9).toISOString(),
      duracaoMin: 120,
      vagas: 10,
    },
  ];

  const inscricoes: Inscricao[] = [];
  const inscritoEm = diaRelativo(agora, -1, 20).toISOString();

  function inscreverOutros(acaoId: string, quantidade: number, presentes = 0) {
    const acao = acoes.find((a) => a.id === acaoId)!;
    OUTROS_VOLUNTARIOS.slice(0, quantidade).forEach((voluntario, i) => {
      inscricoes.push({
        id: `insc-${acaoId}-${voluntario.id}`,
        acaoId,
        voluntarioId: voluntario.id,
        inscritoEm,
        ...(i < presentes ? { presencaConfirmadaEm: acao.inicio } : {}),
      });
    });
  }

  function inscreverEu(acaoId: string, presente = false) {
    const acao = acoes.find((a) => a.id === acaoId)!;
    inscricoes.push({
      id: `insc-${acaoId}-${EU.id}`,
      acaoId,
      voluntarioId: EU.id,
      inscritoEm,
      ...(presente ? { presencaConfirmadaEm: acao.inicio } : {}),
    });
  }

  inscreverEu('acao-limpeza-brava');
  inscreverOutros('acao-limpeza-brava', 6);
  inscreverOutros('acao-contacao', 3);
  inscreverOutros('acao-reforco', 4); // lotada
  inscreverEu('acao-feira-adocao');
  inscreverOutros('acao-feira-adocao', 7);
  inscreverOutros('acao-agasalhos', 3);
  inscreverOutros('acao-sopao', 5);
  inscreverOutros('acao-vacinacao', 2);
  inscreverOutros('acao-plantio', 5);

  inscreverEu('acao-molhes', true);
  inscreverOutros('acao-molhes', 9, 8);
  inscreverEu('acao-banho-abrigo', true);
  inscreverOutros('acao-banho-abrigo', 5, 5);
  inscreverEu('acao-oficina-leitura', true);
  inscreverOutros('acao-oficina-leitura', 4, 3);
  inscreverOutros('acao-reciclaveis', 8, 7);

  return {
    perfil: null,
    voluntario: EU,
    ongId: 'ong-mar-limpo',
    ongs: ONGS,
    voluntarios: [EU, ...OUTROS_VOLUNTARIOS],
    acoes,
    inscricoes,
  };
}
