// ===== HABILIDADES =====
const HABILIDADES = {};

// Habilidades do Caminho da Espada (escolhíveis via popup, custo PCE)
const HABS_CAMINHO_ESPADA = [
  { nome: 'Proteção Laminar', desc: 'Com uma Ação Bônus, adiciona o bônus de classe à CA pelo resto do turno.', acao: 'Ação Bônus', pce: 1 },
  { nome: 'Quebrar Armadura', desc: 'Se acertar, diminui a CA do alvo em -2 por 30 segundos.', acao: 'Ação Padrão', pce: 1, evo: 'Cicatrizes Marcantes (+1 PCE): CA diminuída em -3 até 1 minuto.' },
  { nome: 'Desarmar Inimigo', desc: 'Ao causar dano total com sua arma, use sua reação para tentar desarmar o oponente. Salvaguarda de Força dele vs Destreza sua.', acao: 'Reação', pce: 1, evo: 'Desarme Estratégico (+1 PCE): ativa ao causar 80%+ do dado, usando Reflexos ou Combate.' },
  { nome: 'Corte Profundo', desc: 'Anula a resistência do alvo a dano de corte ou perfurante, se ele a possuir.', acao: 'Passiva', pce: 1 },
  { nome: 'Ponto Fixo', desc: '+3 na próxima jogada de ataque contra locais específicos.', acao: 'Ação Bônus', pce: 1, evo: 'Ponto Letal (+1 PCE): +5 no acerto e margem de crítico +1 contra locais específicos.' },
  { nome: 'Aparada', desc: 'Com sua reação, faça um teste de Combate contra o ataque do oponente. Se passar ou igualar, ambos recebem metade do dano.', acao: 'Reação', pce: 1, evo: 'Rebote (+1 PCE): se igualar ou passar, anula seu dano e o oponente recebe metade do que causou.' },
  { nome: 'Corte X', desc: 'Desfere 2 ataques contra o oponente em um corte em X, na mesma ação.', acao: 'Ação Padrão', pce: 1, evo: 'Corte Z (+1 PCE): 3 ataques | Corte W (+1 PCE): 4 ataques | Corte * (+1 PCE): 5 ataques.' },
];

// Artes da Espada (escolhíveis via popup nos níveis 7,9,12,15,18)
const ARTES_DA_ESPADA = [
  { nome: 'Bloqueio', desc: 'O bônus de bloquear aumenta em +2.' },
  { nome: 'Certeiro', desc: '+1 em seus ataques.' },
  { nome: 'Defesa', desc: '+1 em CA.' },
  { nome: 'Foco', desc: 'Acertos críticos causam +1 dado de dano extra.' },
  { nome: 'Letal', desc: 'A margem de crítico aumenta em +1.' },
  { nome: 'Latente', desc: 'Requer Potência e Corte Profundo. Ataques de corte se tornam perfurantes ou o contrário, à escolha.' },
  { nome: 'Ligão', desc: 'O bônus de esquiva aumenta em +2.' },
  { nome: 'Preciso', desc: '+2 em testes com sua espada fora de cenas de combate.' },
  { nome: 'Potência', desc: 'Seus ataques causam +2 de dano.' },
  { nome: 'Resistência', desc: '+2 em todos os testes de resistência.' },
];

HABILIDADES.Espadachim = {
  base: [
    { nome: 'Armamento Devoto', nivel: 1, desc: '+1 em testes de ataque e rolagens de dano com qualquer espada de proficiência.', acao: 'Passiva', evo: 'Nível 6: bônus aumenta para +2 em ataque e dano.' },
    { nome: 'Postura de Combate', nivel: 1, desc: 'Escolha uma postura até o início do próximo turno: Ofensiva (+2 dano), Defensiva (+2 CA) ou Fluída (+3m deslocamento).', acao: 'Ação Bônus' },
    { nome: 'Leitura de Movimento', nivel: 2, desc: 'Sempre que uma criatura errar você, recebe +1 cumulativo no próximo ataque contra ela. Máximo igual ao bônus de Sabedoria.', acao: 'Passiva' },
    { nome: 'Corte Acelerado', nivel: 3, desc: 'Gaste uma ação padrão e 2 PE para avançar 9m em linha reta e atingir um alvo. Os dois primeiros ataques corpo a corpo contra ele recebem +2 no teste de ataque.', acao: 'Ação Padrão' },
    { nome: 'Olho da Lâmina', nivel: 4, desc: 'Escolha um alvo. Até o início do seu próximo turno: ignora meia cobertura e bônus de escudo contra ele, e recebe +2 em ataques contra ele.', acao: 'Ação Bônus' },
    { nome: 'Caminho da Espada', nivel: 6, desc: 'Nos níveis 6, 10, 12, 14, 17 e 20 você pode escolher uma habilidade de espada. Habilidades iniciais custam 1 PCE, evoluções +1 PCE cada.', acao: 'Passiva', _especial: 'caminho_espada' },
    { nome: 'Domínio da Lâmina', nivel: 6, desc: 'Ao acertar um ataque, gaste o PE correspondente para: desnortear o alvo (-2 em acerto até o próximo turno); aplicar a manobra Empurrar usando Destreza; ou Recuar 1,5m sem provocar ataques de oportunidade.', acao: 'Passiva' },
    { nome: 'Arte da Espada', nivel: 7, desc: 'Escolha uma Arte da Espada. Novas artes nos níveis 9, 12, 15 e 18.', acao: 'Passiva', _especial: 'arte_espada' },
    { nome: 'Ritmo do Duelo', nivel: 8, desc: 'Ao acertar um alvo pela segunda vez consecutiva sem errar, recebe um marcador (máx 3). Ao atingir 3 marcadores, recupera 1 PCE.', acao: 'Passiva' },
    { nome: 'Aparada (Passiva)', nivel: 11, desc: 'Quando for atacado, gaste sua reação para fazer um corte no objeto, projétil ou inimigo a 3m de você. Se o dano causado for igual ou maior ao do atacante, anula o dano.', acao: 'Reação' },
    { nome: 'Zona de Controle', nivel: 13, desc: 'Inimigos em 3m provocam ataque de oportunidade ao se mover e não recebem bônus por flanquear você. Uma vez por rodada pode realizar um ataque de oportunidade sem gastar reação, gastando o PE necessário.', acao: 'Passiva' },
    { nome: 'Mil Cortes', nivel: 17, desc: 'Em raio de 4,5m, escolha até 5 inimigos para atacar simultaneamente, retornando ao centro após. Role um dado de acerto para cada alvo. Ao acertar 3 ou mais, recupera 1 PCE.', acao: 'Ação Padrão' },
    { nome: 'Mestre da Espada', nivel: 20, desc: 'Seus ataques ignoram resistências não mágicas. Com espada: margem de crítico +2, recupera 1 PE ao acertar um crítico e 1 PCE ao incapacitar um inimigo.', acao: 'Passiva' },
  ],
  caminhos: {}
};

HABILIDADES.Bardo = {
  base: [
    { nome: 'Apoiar', nivel: 1, pe: 1, peEvolucao: 2, desc: 'Concede vantagem no próximo teste a um aliado dentro do Alcance do Som que possa ver ou ouvir você. Custos: 1 PE; evolução no nível 7 vira Reação de 2 PE, uma vez por rodada.', acao: 'Ação Bônus', evo: 'Nível 7: Inspirar Confiança — reação contra ataque errado do aliado.' },
    { nome: 'Canção de Cura', nivel: 1, pe: 2, peEvolucao: 4, desc: 'Cura 1d6 + Carisma em 4,5m ao redor por 2 PE. A cura é reduzida à metade abaixo da metade dos PV máximos.', acao: 'Ação Padrão', evo: 'Nível 6: 4 PE, área de 6m e 2d6 + Carisma.' },
    { nome: 'Canção Bárbica', nivel: 2, pe: 1, desc: 'Por 1 PE e 1 minuto, concede dano adicional ao primeiro acerto do aliado por turno: 2–4: +1d4; 5–8: +1d6; 9–12: +1d8; 13–16: +1d10; 17–20: +1d12.', acao: 'Ação Bônus' },
    { nome: 'Eclético', nivel: 3, pe: 2, desc: 'Antes de um teste de Constância, gaste 2 PE: Versatilidade soma seu Bônus de Classe se não tiver proficiência; ou Presença de Palco usa Atuação em Persuasão, Lábia, Enganação ou Intimidação.', acao: 'Passiva', ativavel: true },
    { nome: 'Impulso', nivel: 5, pe: 4, desc: 'Por 4 PE, criaturas em 3m fazem Constituição contra sua CD. Falha: 1d8 trovejante e empurrão de 7,5m; impacto em obstáculo causa 1d4. Sucesso: metade e sem empurrão.', acao: 'Ação Padrão' },
    { nome: 'Confusão Inimiga', nivel: 7, pe: 6, desc: 'Por 6 PE, até 2 criaturas no Alcance do Som fazem Constituição contra sua CD. Quem falhar fica em desvantagem em ataques até o fim do próximo turno.', acao: 'Ação Padrão' },
    { nome: 'Inspirar Confiança', nivel: 7, pe: 2, desc: 'Evolução de Apoiar: reação de 2 PE, uma vez por rodada, após um aliado errar um ataque. Ele repete a jogada e deve ficar com o segundo resultado.', acao: 'Reação', ativavel: true },
    { nome: 'Ala de Segredos', nivel: 9, desc: 'Escolha uma habilidade de nível 6 de outro Caminho de Bardo, pagando seu custo e usando sua CD. Evolução no nível 13: escolha outra habilidade, também podendo ser de nível 9.', acao: 'Passiva', evo: 'Nível 13: uma segunda habilidade de outro Caminho.' },
    { nome: 'Impulsão Sonora', nivel: 12, pe: 10, desc: 'Por 10 PE, você e 1 aliado a até 4,5m criam até 3 impulsões de 4,5m em linha reta sem ataques de oportunidade. Ataques com vantagem; aliado ataca sem vantagem.', acao: 'Ação de Movimento' },
  ],
  caminhos: {
    'Bravura': {
      proficiencias: 'Aptidão em Vontade; proficiência em Espadas Longas, Arcos Longos e Curtos',
      habs: [
        { nome: 'Ataque Extra', nivel: 6, desc: 'Se acertar um ataque com arma usando a Ação Padrão, pode atacar +1 vez com a mesma ação.', acao: 'Passiva', evo: 'Nível 13: 2 ataques extras.' },
        { nome: 'Contra Peso', nivel: 9, desc: 'Música que deixa o clima mais leve. Aliados que escutam têm vantagem contra Amedrontado, Apavorado ou Encantado por 1 minuto.', acao: 'Ação Padrão' },
        { nome: 'Sinfonia de Guerra', nivel: 13, desc: 'Ao entoar uma canção de Bardo com Ação Padrão, gaste 5 PE e sua ação bônus para atacar com sua arma.', acao: 'Passiva' },
        { nome: 'Vontade de Ferro', nivel: 17, desc: 'Por 16 PE e 6 turnos, aliados que veem ou ouvem você ganham +1 CA. Ao acertar um inimigo, o próximo ataque de cada aliado causa dano adicional igual ao seu modificador de Carisma.', acao: 'Ação Bônus' },
        { nome: 'Determinação Pranteada', nivel: 20, desc: 'Uma vez por descanso longo, por 1 minuto aliados que podem ouvir você causam +6 do mesmo tipo de seus ataques. Aliados Morrendo no início da ação voltam com 1 PV e retornam a Morrendo ao fim.', acao: 'Ação Completa' },
      ]
    },
    'Pavor': {
      proficiencias: 'Aptidão em Intimidação',
      habs: [
        { nome: 'Fiddle', nivel: 6, desc: 'Ao acertar com arma, gaste PE para causar 1d8 psíquico. Teste de Vontade: falha = +1d4 psíquico + Amedrontado; passa = só dano adicional.', acao: 'Passiva' },
        { nome: 'Terror Contagiante', nivel: 9, desc: 'Ao causar Amedrontado, alvos adjacentes em 1,5m também fazem teste de resistência ou ficam amedrontados pelo mesmo tempo.', acao: 'Passiva' },
        { nome: 'Olhar Perturbador', nivel: 13, desc: 'Alvo a até 15m faz salvaguarda de Carisma: falha = Apavorado por 1 min + 3d6 psíquico + desvantagem em testes de Carisma; passa = só dano.', acao: 'Ação Padrão' },
        { nome: 'Medo Inabalável', nivel: 17, desc: '1x por descanso longo. Alvo que entenda e escute faz salvaguarda de Sabedoria: falha = obedece comandos por 1 min. A cada falha no reteste, +1 na CD.', acao: 'Passiva' },
        { nome: 'Presságio da Morte', nivel: 20, desc: 'Uma vez por descanso longo, por 2 turnos. Inimigos em 12m fazem Carisma contra sua CD; falha: Paralisado por 2 turnos; sucesso: 3d10 psíquico sem condição. Dano quebra a paralisia e causa Apavorado até o fim.', acao: 'Ação Padrão' },
      ]
    },
    'Vigor': {
      proficiencias: 'Aptidão em Persuasão; Magias de Cura (regra de Mago)',
      habs: [
        { nome: 'Toque Acolhedor', nivel: 6, desc: 'Cura 1d8 + Persuasão a um aliado em 12m. Recupera feridas leves.', acao: 'Ação Padrão', evo: 'Nível 9: 2d8 | Nível 13: 3d8 | Nível 17: 4d8' },
        { nome: 'Ajuda Temporária', nivel: 9, desc: 'Por 8 PE, concede 12 PV Temporários e +3 no próximo teste de resistência a aliados que escutam. Não acumulativo. Nível 13: 16 PV; nível 17: 28 PV.', acao: 'Ação Bônus', evo: 'Nível 13: 16 PV Temporários | Nível 17: 28 PV Temporários' },
        { nome: 'Música de Ferro', nivel: 13, desc: 'Por 12 PE e 1 minuto, aliados em 15m recebem Resistência igual à sua Persuasão + 2 contra dano psíquico.', acao: 'Ação Padrão' },
        { nome: 'Orquestra Sinfônica', nivel: 17, desc: 'Uma vez por descanso longo, todos em 22m recuperam 7d12 + Persuasão PV e 5d8 PE.', acao: 'Ação Completa' },
      ]
    },
    'Perdição': {
      proficiencias: 'Aptidão em Intimidação',
      habs: [
        { nome: 'Onda Potente', nivel: 6, desc: 'Empurra alvos em 4,5m ao redor a 18m de distância, causando 2d8 trovejante.', acao: 'Ação Padrão' },
        { nome: 'Nota Aguda', nivel: 9, desc: 'Acorde agudo em área de 9m. Salvaguarda de Vigor: falha = 3d8 + Intimidação trovejante; passa = metade.', acao: 'Ação Padrão' },
        { nome: 'Ressonância Despedaçante', nivel: 13, desc: 'Por 12 PE, ponto a até 18m com raio de 4,5m faz Vigor contra sua CD: 6d6 + Intimidação trovejante; falha também deixa Caído. Objetos frágeis e estruturas recebem dobro.', acao: 'Ação Padrão' },
        { nome: 'Tremor Infundado', nivel: 17, desc: 'Por 16 PE, área de 9m no chão ou cone de 12m causa 8d6 + Intimidação trovejante. Destreza: falha = dano total e lançamento de 9m para cima; sucesso = metade e elevação de 3m.', acao: 'Ação Padrão' },
        { nome: 'Dó Extermínio', nivel: 20, desc: 'Uma vez por descanso longo, todos em 22m sofrem 8d10 + Intimidação trovejante. Falha: dano total e Atordoado por 2 turnos; sucesso: metade e Surdo por 1 minuto.', acao: 'Ação Completa' },
      ]
    },
    'Soneto': {
      proficiencias: 'Aptidão em Lábia; pode entoar sem instrumento com Alcance do Som de 9m',
      habs: [
        { nome: 'Rima Certeira', nivel: 6, desc: 'Reação de 2 PE quando um aliado que possa te ouvir falhar em uma salvaguarda. Ele repete o teste e deve aceitar o segundo resultado.', acao: 'Reação' },
        { nome: 'Via Sonora', nivel: 9, desc: 'Por 8 PE e uma ação de Movimento, crie uma onda até 12m ao redor e mova-se junto dela. Se atacar no mesmo turno, tem vantagem.', acao: 'Ação de Movimento' },
        { nome: 'Sinfonia Cadenciada', nivel: 13, desc: 'Ao conjurar uma canção de Bardo com Ação Padrão, gaste 5 PE e sua ação bônus. Um aliado pode usar sua reação imediatamente para atacar uma vez com arma ou se deslocar até metade do deslocamento.', acao: 'Ação Bônus' },
        { nome: 'Refrão Persistente', nivel: 17, desc: '1x por descanso longo: habilidade que afeta múltiplos aliados dura o dobro, ou se for instantânea, repete no início do próximo turno sem custo.', acao: 'Passiva' },
        { nome: 'Canção Dominante', nivel: 20, desc: 'Uma vez por descanso longo, inimigos em 22m que podem ouvir fazem Vontade contra sua CD por 1 minuto. Falha: só podem executar as mesmas ações que você ou sincronias musicais e ficam Cansados ao fim; sucesso: Desprevenidos até o início do próximo turno.', acao: 'Ação Completa' },
      ]
    },
  }
};

HABILIDADES.Feiticeiro = {
  base: [
    { nome: 'Magia Inata', nivel: 1, desc: 'Conjura magias dos capítulos Elemental, Orgânica e Mística sem grimório. Usa Vontade no lugar de Arcanismo e soma o bônus de Carisma uma vez ao dano mágico. Conhece 3 magias no nível 1, 9 no nível 18, até o Volume 7.', acao: 'Passiva' },
    { nome: 'Ressonância', nivel: 1, desc: 'Escolha uma Afinidade no nível 1: seu Ponto começa aceso em todo combate. Conjurar Volumes acende Pontos Elemental, Orgânica ou Mística; ao completar os três, dispara uma Convergência de 3 Dados de Surto sem ação ou PE, centrada no alvo ou ponto da magia, ou em você se for pessoal.', acao: 'Passiva' },
    { nome: 'Faísca Inata', nivel: 1, pe: 1, desc: 'Ação Padrão, 1 PE, alcance 12m. Ataque mágico 1d20 + Vontade contra a CA; acerto causa 1 Dado de Surto + bônus de Carisma do dano ligado à Afinidade. Não acende ou apaga Pontos.', acao: 'Ação Padrão' },
    { nome: 'Esgotar a Fonte', nivel: 2, desc: '1 vez por turno, ao pagar uma magia ou habilidade, pode pagar até metade do custo em PV na troca de 2 PV por 1 PE. Nunca reduz seus PV abaixo de 1; PV temporários e RD não reduzem esse custo.', acao: 'Passiva' },
    { nome: 'Inflexão', nivel: 3, pe: 2, uso: '1 vez por turno', desc: 'Ação Livre ao conjurar. Escolha Alcançar (sobe uma faixa, máximo Longo), Dividir (segunda criatura a até 3m; divide os dados de dano e mantém condições), ou Firmar (+2 na CD ou no ataque mágico).', acao: 'Ação Livre' },
    { nome: 'Escoar', nivel: 5, desc: 'Reação antes do resultado de ataque ou salvaguarda contra você. Gaste 1 ou 2 Pontos acesos para reduzir dano em 1 Dado de Surto por Ponto + bônus de Carisma, mesmo se passar ou errar. Não dispara Convergência.', acao: 'Reação' },
    { nome: 'Fusão Instintiva', nivel: 7, uso: '1 vez por descanso curto', desc: 'Ação Padrão que conjura duas magias de tipos diferentes. Paga a soma dos custos +2 PE e a soma dos Volumes não pode exceder seu Volume máximo +1. Ambas acendem Pontos e podem disparar Convergência.', acao: 'Ação Padrão' },
    { nome: 'Fôlego da Convergência', nivel: 9, desc: 'Sempre que sua Convergência dispara, recupera PE igual ao Bônus de Classe, até o máximo.', acao: 'Passiva' },
    { nome: 'Último Surto', nivel: 12, uso: '1 vez por descanso longo', desc: 'Reação quando um ataque ou efeito reduziria você a 0 PV: fica com 1 PV, ganha 3 Dados de Surto em PV temporários e dispara uma Convergência centrada em você com raio de 4,5m, sem alterar os Pontos.', acao: 'Reação' },
  ],
  caminhos: {
    'Cataclismo': {
      proficiencias: 'Convergência ampliada em dano, deslocamento e ruína',
      habs: [
        { nome: 'Detonação', nivel: 6, desc: 'Sua Convergência passa para 4 Dados de Surto e raio de 4,5m. Na falha, empurra o alvo 3m e deixa Desprevenido até sofrer um ataque. Sempre que uma Convergência disparar, sofre 1 Dado de Surto de dano arcano; RD não vale e nunca pode deixar você abaixo de 1 PV.', acao: 'Passiva' },
        { nome: 'Rastro de Ruína', nivel: 9, desc: 'Cada área de sua Convergência vira ruína por 2 rodadas: terreno difícil para inimigos e dano de 1 Dado de Surto sem salvaguarda a quem começa o turno nela. Só existe uma área em ruínas por vez.', acao: 'Passiva' },
        { nome: 'Sobrecarga', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação Padrão em ponto a 18m. Libera Convergência de 6 Dados de Surto em raio de 4,5m, mesmo sem Tríade. Pontos não mudam e o Retorno vale.', acao: 'Ação Padrão' },
        { nome: 'Terra Arrasada', nivel: 17, desc: 'Na falha da salvaguarda da Convergência, o alvo fica Enfraquecido até o fim do próximo turno e a Convergência ignora resistências.', acao: 'Passiva' },
        { nome: 'Cataclismo', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação Completa, longo 36m, círculo de 12m. Reflexos contra sua CD: falha sofre 12d12 arcano e fica Caído e Enfraquecido até o fim do próximo turno; sucesso sofre metade sem condições. Ruína por 3 rodadas e Retorno em dobro.', acao: 'Ação Completa' },
      ]
    },
    'Maré': {
      proficiencias: 'Convergência voltada a proteção e recuperação',
      habs: [
        { nome: 'Maré Cheia', nivel: 6, desc: 'Ao disparar a Convergência, escolha Quebra-mar (efeito normal) ou Maré (não causa dano nem salvaguarda; surge em você e concede 2 Dados de Surto em PV temporários a aliados a até 6m).', acao: 'Passiva' },
        { nome: 'Vazante', nivel: 9, desc: 'Escoar pode proteger um aliado a até 9m. Gaste os Pontos antes do resultado e o aliado recebe a redução de dano: 1 Dado de Surto por Ponto + bônus de Carisma.', acao: 'Passiva' },
        { nome: 'Maré Alta', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação Padrão por 4 turnos. Você e aliados a até 9m recebem RD 3 contra todo dano e recuperam 1d8 PV no início de cada turno. A maré some se você ficar Inconsciente.', acao: 'Ação Padrão', duracao: '4 turnos' },
        { nome: 'Último Fôlego', nivel: 17, pe: 16, uso: '1 vez por descanso longo', desc: 'Reação a 12m contra aliado que acabou de cair a 0 PV. Ele volta com 4 Dados de Surto + bônus de Carisma em PV e perde 1 condição negativa à escolha. Não revive mortos permanentes.', acao: 'Reação' },
        { nome: 'Oceano Interior', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação Completa por 3 turnos. Você e aliados a até 15m recebem RD 5 e recuperam 3d8 PV no início de cada turno. No início dos seus turnos, uma Convergência Maré dispara sozinha, sem Pontos.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    },
    'Distorção': {
      proficiencias: 'Controle de espaço, movimento e tempo',
      habs: [
        { nome: 'Convergência Gravitacional', nivel: 6, desc: 'Alvos que falhem na salvaguarda da Convergência são puxados até 3m ao centro e ficam com metade do deslocamento até o fim do próximo turno. Quem passa sofre apenas metade do dano, sem efeito.', acao: 'Passiva' },
        { nome: 'Passo Dobrado', nivel: 9, pe: 2, uso: '1 vez por turno', desc: 'Ação de Movimento, alcance 6m. Teleporte a espaço livre que possa ver sem ataques de oportunidade. No turno em que sua Convergência disparar, custa ação Livre e 0 PE.', acao: 'Ação de Movimento' },
        { nome: 'Ponto de Singularidade', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação Padrão em ponto a 18m com raio de 6m. Vigor contra sua CD: falha puxa 6m, causa 4d8 impacto e Agarrado até o início do próximo turno; sucesso puxa 3m e causa metade sem Agarrado.', acao: 'Ação Padrão' },
        { nome: 'Instante Perdido', nivel: 17, pe: 16, uso: '1 vez por descanso longo', desc: 'Ação Padrão a 18m. Vontade contra sua CD: falha perde o próximo turno inteiro; sucesso perde apenas Reação até o início do próximo turno. Chefes com ND maior que seu nível −2 só perdem ação Padrão e reação.', acao: 'Ação Padrão' },
        { nome: 'Fim do Tempo', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação Completa em inimigos a até 15m. Vontade contra sua CD: falha fica Paralisado até o fim do próximo turno; sucesso perde reação e ação bônus. Chefes com ND maior que seu nível −2 ficam Imóveis e perdem a ação Padrão.', acao: 'Ação Completa' },
      ]
    }
  }
};

HABILIDADES.Mago = {
  base: [
    { nome: 'Grimório Arcano', nivel: 1, desc: 'Seu grimório comporta Arcanismo + nível magias anotadas. Você só pode conjurar magias transcritas e traduzidas nele; transcrever uma magia leva 2 horas menos seu bônus de Arcanismo.', acao: 'Passiva' },
    { nome: 'Conjuração Arcana', nivel: 1, desc: 'Começa com três magias de volume 1. Para conjurar uma magia, leia-a no grimório. Seu dano mágico pode somar seu modificador de Inteligência.', acao: 'Passiva' },
    { nome: 'Magias Controladas', nivel: 1, desc: 'Pode manter magias controladas guardadas até um limite de 1 + modificador de Inteligência e lançar uma delas usando uma ação bônus.', acao: 'Passiva' },
  ],
  caminhos: {
    'Caminho do Colecionador': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Conhecimento Ampliado', nivel: 6, desc: 'Aprende uma magia adicional de um volume ao qual já tenha acesso. Pode escolher outra magia nos níveis 9, 12, 17 e 20.', acao: 'Passiva' },
        { nome: 'Grimório Aprimorado', nivel: 9, desc: 'A durabilidade do grimório aumenta em 6 + seu bônus de classe.', acao: 'Passiva' },
        { nome: 'Favoritismo Pessoal', nivel: 13, desc: 'Recebe +5 na CD para testes de resistência de suas magias.', acao: 'Passiva' },
        { nome: 'Anular Magia', nivel: 17, desc: 'Contra magia ou efeito mágico que permita um teste de resistência para reduzir dano à metade: ao passar, não sofre dano; ao falhar, sofre apenas metade. Também anula condições e danos adicionais que seriam ignorados ao passar no teste.', acao: 'Passiva' },
        { nome: 'Coleção Absoluta', nivel: 20, desc: 'Enquanto estiver com o grimório, aprende e pode usar todas as magias dos volumes 1 a 4, pagando seus custos normalmente.', acao: 'Passiva' },
      ]
    },
    'Caminho do Necromante': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Servos Mortos-Vivos', nivel: 6, desc: 'Recebe a magia Ressuscitar Mortos; se já a possuir, seu custo é reduzido em 2 Mana. Ao conjurá-la, escolha um benefício: criar um servo adicional a partir de uma pilha de ossos ou restos; aumentar os PV do servo em 2 + seu nível de Mago; ou conceder +2 à Defesa e à Constituição do servo (o bônus aumenta para +4 no nível 12). Se escolher outro benefício, ele também vale para ambos os servos.', acao: 'Passiva' },
        { nome: 'Ceifador Energético', nivel: 9, desc: 'Ao finalizar uma criatura, por qualquer meio, recupera PV ou Mana em quantidade igual ao seu nível + modificador de Inteligência. A recuperação não pode exceder os limites máximos seus ou da criatura. Não funciona contra mortos-vivos ou maquinário.', acao: 'Passiva' },
        { nome: 'Mortos Superiores', nivel: 13, desc: 'Ao conjurar Ressuscitar Mortos, escolha dois benefícios em vez de um. Adiciona à lista: +4,5m a todos os deslocamentos do servo; bônus igual ao seu bônus de classe em testes de duas constâncias à sua escolha; ou +1d12 de dano corpo a corpo (aumenta para +2d10 no nível 18).', acao: 'Passiva' },
        { nome: 'Ceifador Perfeito', nivel: 17, desc: 'Ceifador Energético também pode afetar um servo morto-vivo seu a até 6m. Se houver mais de um servo na área, escolha qual será afetado; os limites de recuperação continuam valendo.', acao: 'Passiva' },
        { nome: 'Aniquilador Necrótico', nivel: 20, desc: 'Com uma ação completa e 20 Mana, toque uma criatura a até 1,5m. Ela faz um teste de Constituição contra sua CD; se falhar, sofre 7d10 + 20 de dano necrótico e Decomposição. Se passar, sofre metade do dano e evita a condição. Ignora resistências; se reduzir a criatura a 0 PV, ela morre imediatamente, sem salvaguardas contra a morte.', acao: 'Ação Completa' },
      ]
    },
    'Especialista Arcano — Elemental': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Especialidade Mágica — Elemental', nivel: 6, desc: 'Escolhe o tipo Elemental. Suas magias desse tipo recebem +2 na CD para testes de resistência e custam 2 Mana a menos.', acao: 'Passiva' },
      ]
    },
    'Especialista Arcano — Orgânica': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Especialidade Mágica — Orgânica', nivel: 6, desc: 'Escolhe o tipo Orgânica. Suas magias desse tipo recebem +2 na CD para testes de resistência e custam 2 Mana a menos.', acao: 'Passiva' },
      ]
    },
    'Especialista Arcano — Mística': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Especialidade Mágica — Mística', nivel: 6, desc: 'Escolhe o tipo Mística. Suas magias desse tipo recebem +2 na CD para testes de resistência e custam 2 Mana a menos.', acao: 'Passiva' },
      ]
    },
  }
};

HABILIDADES.Obscuro = {
  base: [
    { nome: 'Manto Vivo', nivel: 1, desc: 'Usa uma Ação Bônus e PE para moldar sua sombra viva em um Molde ativo. O primeiro Molde da cena custa 2 PE; trocar de Molde custa 1 PE. Apenas um Molde normal fica ativo por vez. Começa com 2 Moldes à escolha: Arma, Membro, Manto ou Vínculo.', acao: 'Ação Bônus' },
    { nome: 'Olhos das Sombras', nivel: 1, desc: 'Enxerga em escuridão não-mágica e mágica como se fosse penumbra, até 18m.', acao: 'Passiva' },
    { nome: 'Molde de Arma', nivel: 1, desc: 'Sua sombra copia perfeitamente uma arma ou munição já empunhada, usando dados originais com o bônus de Sabedoria. Tem 10 + sua CS de Conjurar em PV e pode ser arremessada até 9m, retornando ao fim do ataque.', acao: 'Ação Bônus', evo: 'Nível 3: uma vez por turno, no primeiro acerto, gaste 2 PE para aplicar Enfraquecido até seu próximo turno. Nível 14: +2 em ataques e dano, +2 de CA física e Corte Intangível contra resistência necrótica e bônus de Armadura/Escudo.' },
    { nome: 'Molde de Membro', nivel: 1, desc: 'Estende braços e pernas sombrias em até 3m. Manipula objetos à distância e pode realizar ataques corpo a corpo em fendas próximas ao alvo.', acao: 'Ação Bônus', evo: 'Nível 9: o alcance sobe para 9m. Como reação sem custo, intercepta um ataque físico contra você ou aliado a até 3m com 1d20 + Conjurar contra o teste do atacante; em igualdade ou vitória, o dano cai pela metade.' },
    { nome: 'Molde de Manto', nivel: 1, desc: 'Veste seu corpo com roupas, máscaras e adornos sombrios. Concede +2 + seu bônus de Carisma em Enganação e Atuação; coberto e em ambiente escuro, +8 em Furtividade.', acao: 'Ação Bônus', evo: 'Nível 9: ataques à distância contra você têm desvantagem. Uma vez por descanso curto, pode usar sua reação para ficar Fortemente Obscurecido até o início do seu próximo turno.' },
    { nome: 'Molde de Vínculo', nivel: 1, desc: 'Liga sua sombra à sombra de uma criatura ou objeto a até 9m. A ligação tem PV igual à sua CS de Conjurar e permite rastrear direção e distância exatas; Puxar ou Prender custa ação bônus e 2 PE.', acao: 'Ação Padrão', evo: 'Nível 14: alcance sobe para 18m e o Molde pode prender 2 alvos ao mesmo tempo, permitindo 1 efeito por turno.' },
    { nome: 'Corrosão Sombria', nivel: 2, desc: 'Uma vez por turno, ao acertar seu Molde de Arma em alvo em penumbra ou escuridão, causa dano necrótico adicional conforme o nível: 2–4 +1d6, 5–8 +2d6, 9–12 +3d6, 13–16 +4d6, 17–19 +5d6, 20 +6d6.', acao: 'Passiva' },
    { nome: 'Entendimento Oculto', nivel: 5, desc: 'Escolha seu Caminho e 1 truque da lista de Truques do Obscuro. Escolhe novamente nos níveis 9, 13 e 17, totalizando 4 truques.', acao: 'Passiva' },
    { nome: 'Molde de Duplo', nivel: 7, desc: 'Cria um clone de sombra adjacente com CA 10, PV igual ao bônus de Sabedoria, deslocamento 9m e imunidade a condições. Você troca de lugar com ele com ação bônus ou reação. Limite de 1 em campo e exclusivo.', acao: 'Ação Bônus', evo: 'Nível 15: cria uma Sombra Residual visível no alcance; enquanto existir, após um acerto seu com Molde de Arma ela replica o ataque causando metade do dano.' },
    { nome: 'Manipulação Alheia', nivel: 9, desc: 'Transforma a sombra visível de outra criatura ou objeto em uma extensão física por 1 turno. Uma vez, usando Sabedoria como Força, realiza Agarrar, Derrubar, Empurrar ou Puxar contra alvo a até 3m da sombra.', acao: 'Ação Padrão', custo: '8 PE' },
    { nome: 'Santuário Sombrio', nivel: 12, desc: 'Cria uma redoma de 15m de diâmetro por 4 turnos. Só você enxergar lá dentro, seus Moldes ficam invisíveis e ganham Vantagem; inimigos ficam Desprevenidos (-2 CA) e cegos. Pode encerrá-la como ação livre.', acao: 'Ação Padrão', custo: '10 PE' },
  ],
  caminhos: {
    'Moldador das Sombras': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Fragmentos Sombrios', nivel: 6, desc: 'Cada acerto aloja 1 fragmento gratuitamente; o mesmo acerto pode gastar 1 PE para implantar até mais 2, máximo 3 por alvo. Detonar custa 1 PE por fragmento e causa dano necrótico com escala por nível, dobrado no escuro, além de -3m de deslocamento até o próximo turno.', acao: 'Livre / Ação Bônus' },
        { nome: 'Além do Vazio', nivel: 9, desc: 'Por 3 rodadas e 1x por Descanso Longo, vira Umbra Pura: seu Manto Vivo troca Moldes sem ação bônus e pode manter 2 Moldes normais. Recebe +2 de Defesa e 1 ataque adicional ao Atacar. Corrosão concede PV temporários iguais ao dano; críticos estendem ou reduzem a duração; ao terminar, teste de Vontade CD 16 ou perde 2 rodadas atacando aliados.', acao: 'Ação Bônus' },
        { nome: 'Segunda Pele', nivel: 13, desc: 'Quando atingido por ataque físico ou mágico, como reação custa 3 PE e reduz o dano em dobro do seu bônus de Conjurar. Pode usar até 2 vezes por rodada; a segunda exige 2 Moldes ativos.', acao: 'Reação', custo: '3 PE' },
        { nome: 'Reflexo Sombrio', nivel: 17, desc: 'Na primeira vez que acertar com Molde de Arma no turno, pode gastar 6 PE para marcar o alvo com uma cópia latente. Ela ataca no início do turno seguinte dele, causa apenas o dano da arma original e desaparece.', acao: 'Passiva', custo: '6 PE' },
        { nome: 'Rei das Sombras', nivel: 20, desc: '1x por turno, pode fazer um ataque do Molde de Arma surgir de qualquer sombra a até 9m do alvo. 1x por rodada, quando atingido, uma cópia sombria recebe o golpe e desaparece em uma sombra a até 9m.', acao: 'Passiva' },
      ]
    },
    'Senhor das Feras Sombrias': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Arsenal de Sombras', nivel: 6, desc: 'Captura sombras de inimigos caídos exclusivamente neste caminho. Mantém em campo feras iguais ao bônus de Sabedoria e um arsenal igual à CS de Conjurar. Feras podem ficar a até 6 × Conjurar metros.', acao: 'Passiva' },
        { nome: 'Capturar', nivel: 6, desc: 'Ação Padrão ou ritual pós-combate sem custo de PE contra a sombra de inimigo caído de ND até seu nível + bônus de classe. Teste de Conjurar contra Vontade, com tentativas iguais ao bônus de Sabedoria.', acao: 'Ação Padrão', custo: '0 PE' },
        { nome: 'Sumonar', nivel: 6, desc: 'Manifesta uma fera do arsenal a até 4,5m por ação padrão. Custa 2 PE multiplicados pela categoria da sombra e exige Conjurar CD 10 + custo. Pode ser ancorada a um aliado.', acao: 'Ação Padrão' },
        { nome: 'Marca do Comandante', nivel: 6, desc: 'Ao acertar um inimigo com Molde de Arma, o próximo ataque de qualquer fera contra o alvo ganha Vantagem e +1d6 necrótico.', acao: 'Livre (1x por turno)' },
        { nome: 'Devoção do Abismo', nivel: 9, desc: 'Quando uma fera seria destruída, gaste 3 PE e ela sobrevive com 1 PV. O dano excedente volta para você como dano psíquico e ela contra-ataca causando o dobro do dano normal.', acao: 'Reação', custo: '3 PE' },
        { nome: 'Matilha Implacável', nivel: 13, desc: 'Feras ganham bônus de acerto e dano igual ao bônus de Sabedoria. Você e uma fera ameaçando o mesmo alvo impõem -2 CA a ele contra a fera, que ignora resistência a dano físico.', acao: 'Passiva' },
        { nome: 'Quimera Sombria', nivel: 17, desc: 'Funde 2 feras invocadas em uma monstruosidade até o fim do combate. Soma PV atuais, combina habilidades e ataques e ganha 2 Ações Padrões por turno. O rank é o maior entre as duas.', acao: 'Ação Completa', uso: '1x por Descanso Longo' },
        { nome: 'Despertar do Monarca', nivel: 20, desc: 'Invoca até 4 feras do arsenal em espaços desocupados a até 15m por 3 turnos, sem PE ou limite de invocação. São imunes a controle e cada ataque acertado cura metade do dano causado em seus PV.', acao: 'Ação Completa', uso: '1x por Descanso Longo' },
      ]
    },
  }
};

HABILIDADES.Druida = {
  base: [
    { nome: 'Chamado da Natureza', nivel: 1, desc: 'Comunica-se instintivamente com plantas e animais e fala Primordial. Evolução no nível 4: faz perguntas simples a pequenos espíritos da natureza.', acao: 'Passiva', evo: 'Nível 4: pode perguntar a espíritos de florestas, rios e pedras, que respondem brevemente.' },
    { nome: 'Magia Natural', nivel: 1, desc: 'Usa magias de Flora, Água, Terra e Essência e gasta PE no lugar de Mana. Conhece 2 magias de Volume 1 e usa Natureza no lugar de Arcanismo em ataques mágicos e CDs. Aprende +1 magia nos níveis 3, 6, 9 e 12, podendo subir o volume máximo. Pode trocar 1 magia conhecida por outra do mesmo volume após um descanso longo.', acao: 'Passiva' },
    { nome: 'Sementes', nivel: 1, pe: 1, desc: 'Ação Bônus, 1 PE, alcance 6m. Carrega Natureza, mínimo 2 Sementes, e recupera todas após descanso curto ou longo. Plante até 3 Sementes simultâneas em um ponto ou criatura disposta. Elas passam de Semente a Broto e Flor no início dos seus próximos turnos e duram 4 turnos. Espinheira cria terreno difícil e dano/agarramento; Folhagem concede cobertura parcial e cura aliados; Esporos revelam ocultos e enfraquecem inimigos.', acao: 'Ação Bônus', evo: 'Cultivar (Interlúdio): recebe +2 Sementes extras até o próximo Interlúdio.' },
    { nome: 'Toque Revitalizante', nivel: 2, desc: 'Ação Bônus e toque em criatura orgânica: cura 1d4 + Sabedoria em PV, uma vez por rodada. Custos: 2 PE (níveis 2–4), 3 PE (5–8), 4 PE (9–11) e 5 PE (12+). Não funciona em mortos-vivos ou construtos.', acao: 'Ação Bônus', evo: 'Dado sobe para 1d6 no nível 3, 1d8 no 5, 1d10 no 9 e 1d12 no 12.' },
    { nome: 'Benção Natural', nivel: 3, desc: 'Escolha 1 benefício enquanto estiver a até 12m de área viva, solo fértil, água natural ou uma Semente: Pele de Casca (RD 3 elementar), Seiva Vital (cura 1d4 a cada 2 turnos), Raízes Atentas (+3 Iniciativa e sensação de criaturas no solo), ou Camuflagem Verde (+3 Furtividade e sem rastros). Pode trocar em descanso longo.', acao: 'Passiva', evo: 'Nível 9: escolhe um segundo benefício e Seiva Vital cura 1d6.' },
    { nome: 'Companheiro Animal', nivel: 5, desc: 'No Interlúdio, firma um Laço com um animal natural de ND até metade do seu nível, arredondado para cima. Teste de Sobrevivência ou Natureza contra 10 + 2 × ND; comida preparada favorita concede +2. A fera age no seu turno, obedece comandos simples e pode hospedar suas Sementes. Soma seu Bônus de Classe ao ataque e Sabedoria ao dano.', acao: 'Interlúdio', evo: 'Nível 12: a fera ganha +10 PV máximos e pode hospedar 2 Sementes.' },
    { nome: 'Transformação Feral', nivel: 7, pe: 6, desc: 'Ação Bônus, 6 PE, 4 turnos. Escolha 2 Traços: Garras (1d8 cortante e crítico 19–20), Presas (1d6 perfurante e agarrar com Sabedoria), Couro Grosso (+2 CA e RD 2 físico), Patas Velozes (+4,5m), Membrana (queda controlada), Sentidos Apurados (visão no escuro 12m e +3 em Percepção/Sobrevivência), Nadadeiras (natação terrestre e respiração aquática) ou Espinhos (1d6 perfurante a quem atacar você corpo a corpo). Não conjura magias, mas planta Sementes e usa Toque.', acao: 'Ação Bônus', evo: 'Nível 12: escolhe 3 Traços, dura 6 turnos e custa 10 PE.' },
    { nome: 'Fruto Maduro', nivel: 9, desc: 'Livre, uma vez por turno, ao lado de uma Semente sua em Flor: colhe 1 Espinheira, Folhagem ou Esporos, até o limite de Natureza de Frutos. Espinheira explode e causa seu dado de Semente; Folhagem cura 2d8 + Sabedoria; Esporos deixam a criatura Desprevenida. Dá-se ou arremessa-se como ação bônus até 6m. Cultivar pode gerar 1d4 Frutos à escolha. Frutos são ingredientes nobres (+2).', acao: 'Livre / Ação Bônus', evo: 'Frutos duram até o próximo Interlúdio.' },
    { nome: 'Bosque Vivo', nivel: 12, pe: 10, desc: 'Ação Padrão, 10 PE, área circular de 15m por 4 turnos, 1 vez por descanso curto. Inimigos enfrentam terreno difícil; no início do seu turno todas as suas Sementes avançam 1 estágio; planta 1 Semente por turno como ação livre; aliados curam 1d6 no início do turno deles. Termina se você sair da área ou ficar inconsciente.', acao: 'Ação Padrão' },
  ],
  caminhos: {
    'Micélio': {
      proficiencias: 'Rede de suporte, mobilidade e cura entre Sementes.',
      habs: [
        { nome: 'Rede de Fios', nivel: 6, pe: 2, desc: 'Ação de Movimento, 1 vez por turno. Teleporta-se para um espaço livre ao lado de uma Semente sua a até 12m, sem provocar ataques de oportunidade.', acao: 'Ação de Movimento' },
        { nome: 'Pulso do Micélio', nivel: 9, pe: 8, desc: 'Ação Padrão. Aliados a até 3m de qualquer Semente sua recuperam 2d8 + Sabedoria PV e perdem 1 condição leve à sua escolha: Cegueira, Surdez, Enfraquecido ou Desprevenido.', acao: 'Ação Padrão' },
        { nome: 'Elos Vivos', nivel: 13, pe: 4, desc: 'Reação quando aliado a até 6m de uma Semente sua sofrer dano. Divide o dano igualmente entre ele e até 2 aliados próximos a outras Sementes suas. O dano total não diminui.', acao: 'Reação' },
        { nome: 'Caminho Profundo', nivel: 17, pe: 16, desc: 'Ação Padrão, 1 vez por descanso curto. Você e até 4 aliados a até 3m de uma Semente teleportam-se ao lado de outra Semente sua a até 36m da primeira.', acao: 'Ação Padrão', uso: '1x por descanso curto' },
        { nome: 'Organismo Único', nivel: 20, desc: 'Ação Completa, 1 vez por descanso longo, 3 turnos. Aliados a até 15m de uma Semente recebem RD 5 contra todo dano, ignoram terreno difícil e recuperam 3d8 PV no início do turno. Todas as suas Sementes passam diretamente para Flor.', acao: 'Ação Completa', uso: '1x por descanso longo' },
      ]
    },
    'Enxame': {
      proficiencias: 'Insetos, controle de área e dano perfurante.',
      habs: [
        { nome: 'Nuvem de Insetos', nivel: 6, pe: 4, desc: 'Ação Padrão, 9m, cubo de 3m por 3 turnos. Criaturas fazem Destreza contra sua CD ao entrar uma vez por turno e no início do turno: falha causa 2d6 perfurante, sucesso metade. Ataques à distância contra quem está fora e visão através da nuvem têm desvantagem. Move-se com ação de movimento até 6m.', acao: 'Ação Padrão' },
        { nome: 'Peçonha', nivel: 9, desc: 'Passiva, 1 vez por turno. Quando causar dano a uma criatura dentro de seu Enxame, ela faz Constituição contra sua CD; falha fica Envenenada por 3 turnos. Pode manter 2 Enxames simultaneamente.', acao: 'Passiva' },
        { nome: 'Colmeia', nivel: 13, pe: 12, desc: 'Ação Padrão, 12m, objeto de 1,5m com CA 12 e 40 PV por 4 turnos. No seu turno, inimigos em 3m fazem Destreza contra sua CD e sofrem 3d6 perfurante ou metade. Aliados na área recebem cobertura parcial.', acao: 'Ação Padrão' },
        { nome: 'Praga', nivel: 17, pe: 16, desc: 'Ação Padrão, círculo de 9m de raio por 3 turnos. No início do turno de cada inimigo, Constituição contra sua CD: falha sofre 5d6 perfurante, sucesso metade e fica Cego enquanto estiver na nuvem.', acao: 'Ação Padrão' },
        { nome: 'Rainha do Enxame', nivel: 20, desc: 'Ação Completa, 1 vez por descanso longo, 3 turnos. Seu corpo vira insetos: RD 8 físico, voo 12m e área de 3m. Inimigos adjacentes no início do turno fazem Constituição: falha sofre 4d8, sucesso metade. Não conjura nem usa Toque.', acao: 'Ação Completa', uso: '1x por descanso longo' },
      ]
    },
    'Caçada': {
      proficiencias: 'Marca, instinto predador e transformação feral.',
      habs: [
        { nome: 'Presa', nivel: 6, pe: 2, desc: 'Ação Bônus, alcance 18m, até o fim do combate. Marca uma criatura e sabe direção e distância dela. Uma vez por turno, o primeiro ataque que acertar causa dano extra igual a 1 dado de Semente.', acao: 'Ação Bônus' },
        { nome: 'Instinto Adquirido', nivel: 9, desc: 'Ao derrotar sua Presa, escolha uma característica natural dela. O mestre transforma-a em Traço e você pode escolhê-lo na Transformação Feral até o próximo Interlúdio. Guarda apenas 1 Traço adquirido por vez.', acao: 'Passiva' },
        { nome: 'Matança em Cadeia', nivel: 13, desc: 'Passiva, 1 vez por turno. Ao reduzir uma criatura a 0 PV com Transformação Feral ativa, mova-se até 4,5m sem provocar ataques de oportunidade e faça 1 ataque contra outra criatura, tudo sem gastar ação.', acao: 'Passiva' },
        { nome: 'Predador Alfa', nivel: 17, desc: 'Na Transformação Feral pode escolher 4 Traços. Contra sua Presa, a margem de crítico aumenta em 1 e você faz 1 ataque adicional por turno.', acao: 'Passiva' },
        { nome: 'Besta Primordial', nivel: 20, desc: 'Ação Completa, 1 vez por descanso longo, 3 turnos. Assume forma primordial Grande, ganha +2 CA e RD 5 e seus ataques desarmados causam +2d8. Ao reduzir sua Presa a 0 PV na forma, recebe 15 PV temporários.', acao: 'Ação Completa', uso: '1x por descanso longo' },
      ]
    }
  }
};

HABILIDADES.Cozinheiro = {
  base: [
    { nome: 'Domínio de Facas', nivel: 1, desc: 'Com facas — Adagas, Neko-te e Sai — usa Destreza no lugar de Força nos ataques e no dano. Ganha +1 no ataque e +1 no dano. Uma faca de cozinha comum conta como Adaga. Evolução no nível 6: os bônus sobem para +2.', acao: 'Passiva', evo: 'Nível 6: bônus de +2 no ataque e no dano.' },
    { nome: 'Alimento Preciso', nivel: 1, desc: 'Na ação de Interlúdio Comer/Cozinhar, pode refazer o teste de cozinhar 1 vez e ficar com o melhor resultado. Pode fazer Comer/Cozinhar 2 vezes no mesmo Interlúdio. Com uma ação bônus e 1 PE, passa um Tempero em uma faca sua por 1 minuto: Pimenta causa +1 dado de Tempero de dano queimante no primeiro golpe de faca por turno; Sal impede recuperação de PV no alvo até seu próximo turno; Limão reduz a CA do alvo em 1, acumulável até -3, até seu próximo turno.', acao: 'Passiva', evo: 'Os dados de Tempero crescem por faixa de nível: 1d4, 1d6, 1d8, 1d10 ou 1d12.' },
    { nome: 'Extrair Empecilho', nivel: 2, pe: 0, desc: 'Ação de Movimento, alcance toque, em criatura abatida há no máximo 1 minuto. Faça Natureza contra CD 10 + 2 × o ND. Sucesso: recebe 1 Ingrediente do grau da criatura (Comum, Nobre, Raro ou Lendário) e a carne fica segura. Falha: não recebe Ingrediente; veneno ou ácido causa 1d6 de dano químico. Carrega até 6 Ingredientes; estragam no fim do próximo Interlúdio. Ao cozinhar, cada Ingrediente soma ao teste: +1, +2, +3 ou +4.', acao: 'Ação de Movimento' },
    { nome: 'Paladar Aguçado', nivel: 3, desc: 'Ao provar ou cheirar alimento ou bebida desconhecido, identifica sem teste veneno, droga, remédio ou estrago. Veneno mágico ou muito forte exige Natureza CD 15. Vantagem em salvaguardas contra veneno ingerido. Ganha +3 em testes de Percepção que usem olfato ou paladar.', acao: 'Passiva' },
    { nome: 'Comida Energética', nivel: 4, desc: 'Carrega Porções iguais ao bônus de Sobrevivência, mínimo 2, recuperadas ao fim de descanso curto ou longo em que possa cozinhar, com fogo e utensílios. Comer ou dar uma Porção exige ação bônus. Marmita Energética devolve PE igual a 2 + 2 × seu Bônus de Classe, sem ultrapassar o máximo do alvo.', acao: 'Ação Bônus' },
    { nome: 'Prato Cheio', nivel: 5, desc: 'Uma Porção pode recuperar 2 Dados de Prato + bônus de Sabedoria em PV. Uma criatura não pode comer mais de 1 Porção por rodada. Em Descanso, conta como Comida preparada (Prato cheio) com resultado 14 + seu Bônus de Classe.', acao: 'Ação Bônus' },
    { nome: 'Cozinha Móvel', nivel: 6, desc: 'Não precisa de fogo nem utensílios para recuperar Porções em descanso curto; basta ter ingredientes comuns. Uma vez por Descanso, gasta 1 minuto e 1 Ingrediente para ganhar 1 Porção extra durante uma cena.', acao: 'Passiva' },
    { nome: 'Acerto Letal', nivel: 6, desc: 'A margem de crítico das facas aumenta em 1. Um crítico com faca aplica Sangramento de 1d6 por 2 turnos.', acao: 'Passiva' },
    { nome: 'Desmantelar', nivel: 7, pe: 6, desc: 'Ação Padrão, alcance da faca. Faça um ataque com faca. Se acertar, causa dano normal e o alvo faz Constituição contra sua CD; em falha, perde 2 de CA e 3 de RD contra dano físico até o fim do próximo turno dele. Uma vez por combate, ao acertar, extrai 1 Ingrediente sem precisar abatê-lo.', acao: 'Ação Padrão' },
    { nome: 'Corte Fatal', nivel: 9, pe: 8, desc: 'Ação Padrão, 1 vez por combate, contra criatura com menos da metade dos PV. Ataque com faca; em acerto, o alvo faz Constituição contra sua CD. Falha: cai a 0 PV. Sucesso: sofre 4d6 de dano. Teto para chefes: se o ND for maior que seu nível menos 2, não cai a 0 PV e sofre 6d6 sem salvaguarda.', acao: 'Ação Padrão', uso: '1 vez por combate' },
    { nome: 'Tempero Secreto', nivel: 11, pe: 1, desc: 'Pode manter 2 Temperos na mesma faca, pagando 1 PE por cada um. Mel: no primeiro golpe de faca por turno, cura você ou aliado a até 3m em 1 Dado de Prato + bônus de Sabedoria. Alho: você e aliados a até 3m têm vantagem contra medo; golpes de faca causam +1 Dado de Tempero contra mortos-vivos e aberrações.', acao: 'Ação Bônus' },
    { nome: 'Banquete de Guerra', nivel: 13, pe: 12, desc: 'Ação Completa, custa 1 Porção e 1 vez por descanso curto. Você e aliados a até 6m recuperam 3 Dados de Prato + bônus de Sabedoria em PV e recebem +1 em ataques e salvaguardas por 4 turnos.', acao: 'Ação Completa', uso: '1 vez por descanso curto' },
    { nome: 'Receita Proibida', nivel: 17, pe: 16, desc: 'Ação de 1 minuto, custa 1 Ingrediente Raro ou Lendário e 1 vez por descanso longo. Com o mestre, preserva no Prato uma resistência, sentido, movimento ou ataque da criatura. Quem come ganha a característica por 1 hora; o efeito não pode superar uma habilidade de nível 9 de classe, RD máxima 5 e área máxima de 6d6.', acao: 'Ação de 1 minuto', uso: '1 vez por descanso longo' },
    { nome: 'Menu Degustação', nivel: 20, pe: 0, desc: 'Ação Completa, 1 vez por descanso longo, você e aliados a até 9m recebem três etapas: Entrada ao ativar — 2d10 + Sabedoria em PV e remoção de 1 condição negativa; Prato Principal no início do próximo turno — 2d10 + Sabedoria em PV e 10 PE; Sobremesa no turno seguinte — 3d8 PV temporários e +3 em ataques e salvaguardas até o fim do próximo turno.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
  ],
  caminhos: {}
};

HABILIDADES.Artífice = {
  base: [
    { nome: 'Engenhos', nivel: 1, desc: 'Usa um Aparato com Encaixes iguais ao Bônus de Classe. Monta 5 Núcleos disponíveis — Ígneo, Gélido, Voltaico, Cinético e Protetor — podendo repetir tipos em Encaixes diferentes. Um Núcleo usado fica Quente até o fim do próximo turno. Disparo: ação padrão, 12m, 1d20 + Investigação contra a CA; causa o Dano de Engenho do tipo e a salvaguarda do Núcleo. Protetor concede PV temporários iguais ao Dano de Engenho.', acao: 'Depende da Casca', evo: 'Nível 5: aprimoramento da Oficina de Campo. Nível 12: Engenharia Avançada.' },
    { nome: 'Mina', nivel: 2, desc: 'Ação bônus, 6m, custo do Engenho. Crava uma Mina que detona ao entrar inimigo, ao começar o turno dele a até 1,5m ou no início do seu próximo turno. Área de 3m: falha sofre dano pleno e efeito; sucesso sofre metade sem efeito. Só existe uma Mina. Protetor concede PV temporários a aliados.', acao: 'Ação Bônus' },
    { nome: 'Campo', nivel: 3, desc: 'Ação padrão, 9m, esfera de 3m por 3 turnos. Inimigos que entram ou iniciam turno dentro fazem salvaguarda contra sua CD: falha sofre Dano de Campo e efeito; sucesso não sofre dano. Só existe um Campo. Protetor concede Dano de Campo em PV temporários no início do turno dos aliados.', acao: 'Ação Padrão' },
    { nome: 'Oficina de Campo', nivel: 1, desc: 'Tudo é Investigação: Refinar usa Prestidigitação no lugar da constância normal, enquanto Forjar usa Investigação em vez de Atletismo, Reforçar em vez de História e Consertar usa Investigação. Calibrar concede 1 Encaixe extra até o próximo Interlúdio. Reparo Rápido: bônus, 1 PE, toque; recupera Dano de Campo + Inteligência em objeto ou construto e restaura item quebrado pela metade dos PV.', acao: 'Passiva / Bônus', evo: 'Nível 5: pode Encantar com Investigação mesmo sem treino em Arcanismo.' },
    { nome: 'Choque de Núcleos', nivel: 5, desc: 'Passiva. Uma criatura que sofre dano de dois tipos diferentes seus no mesmo round sofre dano extra do segundo Engenho: +1d6 nos níveis 5–8, +2d6 nos níveis 9–16 e +3d6 nos níveis 17–20. Vale uma vez por criatura por round. Disparo, Mina, Campo, Torreta e Gravar contam.', acao: 'Passiva' },
    { nome: 'Sobrecarga', nivel: 7, desc: 'Ação livre ao usar um Engenho, dobro do custo e 1 vez por combate. Carga Total dobra os dados de dano; Núcleo Quente permite usar Núcleo que já esteja Quente. Em ambos os casos, o Núcleo usado fica Esgotado até o fim do próximo Descanso curto.', acao: 'Ação Livre', uso: '1 vez por combate' },
    { nome: 'Recarregar', nivel: 9, desc: 'Ação padrão ou reação para salvar Joia, custo 8 PE, toque em 1 item com Cargas seu ou aliado. Recupera 1 Carga até o máximo e limita o item a 1 recarga por descanso longo. Não afeta itens Épicos, Lendários, Tesouros ou Relíquias. Uma Joia a até 3m que chegaria a 0 Cargas recebe 1 Carga e não quebra.', acao: 'Ação Padrão / Reação', uso: '8 PE' },
    { nome: 'Engenharia Avançada', nivel: 12, desc: 'Seu Aparato ganha +1 Encaixe permanente. Projeto, ação de Interlúdio: um item seu ou aliado ganha +2 pontos de Capacidade Mágica até o próximo Interlúdio, usados apenas para engastar Joias; no próximo Interlúdio, essas Joias saem sem quebrar. Limite de 1 Projeto por Interlúdio.', acao: 'Passiva / Interlúdio' },
  ],
  caminhos: {
    'Armeiro': {
      proficiencias: 'Armas de fogo de mão e ombro',
      habs: [
        { nome: 'Cano Gravado', nivel: 6, desc: 'Aprende Pistola, Pistola Fecho-de-roda, Mosquete, Mosquetão e Arcabuz. Gravar é ação livre uma vez por turno ao acertar arma de fogo ou Tecnológica: paga o custo do Engenho e gasta um Núcleo disponível, ficando Quente. O golpe causa Dano de Campo do Núcleo e aplica sua salvaguarda.', acao: 'Ação Livre' },
        { nome: 'Rajada de Calibre', nivel: 9, desc: 'Ação padrão, 8 PE. Faz 3 ataques com arma de fogo, cada um com seu teste, contra 1 a 3 alvos a até 6m uns dos outros. Pode aplicar Gravar a 1 deles pagando seu custo.', acao: 'Ação Padrão', uso: '8 PE' },
        { nome: 'Sobrepressão', nivel: 13, desc: 'Margem de crítico das armas de fogo e Tecnológicas aumenta em 1. Num crítico com Gravar, o efeito do Núcleo atinge todos os inimigos a até 3m do alvo, com a mesma salvaguarda, sem dano extra.', acao: 'Passiva' },
        { nome: 'Barragem', nivel: 17, desc: 'Ação padrão, 16 PE, 36m, círculo de 6m, 1 vez por descanso curto. Usa 1 Núcleo disponível, que fica Quente. Falha sofre 8d8 e efeito; sucesso sofre metade sem efeito.', acao: 'Ação Padrão', uso: '1 vez por descanso curto' },
        { nome: 'Modo Cerco', nivel: 20, desc: 'Ação completa, 0 PE, 1 vez por descanso longo, por 3 turnos. Ignora Quente, faz 1 ataque extra com arma de fogo ou Tecnológica por turno sem gastar ação e Gravar não custa PE.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
      ]
    },
    'Construtor': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Torreta', nivel: 6, desc: 'Ação padrão, 4 PE, 6m, duração 4 turnos. Monta uma Obra Pequena com CA 12 e PV 10 + 2 × nível. Usa 1 Núcleo seu; no início de cada turno seu faz Disparo grátis a até 12m com 1d20 + Investigação e Dano de Campo. Só existe uma Torreta.', acao: 'Ação Padrão', uso: '4 PE' },
        { nome: 'Muralha', nivel: 9, desc: 'Ação padrão, 8 PE, 9m, linha de 6m por 3m de altura por 4 turnos. Obra com CA 13 e PV igual a 10 × Bônus de Classe. Bloqueia passagem e visão. Ataque corpo a corpo contra ela causa Dano de Campo ao agressor uma vez por round. Protetor concede RD 3 a aliados a até 1,5m.', acao: 'Ação Padrão', uso: '8 PE' },
        { nome: 'Autômato', nivel: 13, desc: 'Ação padrão, 12 PE, 6m, 1 vez por descanso curto, duração 4 turnos. Monta Obra Média com CA 14, PV 40 e deslocamento 9m. Seu turno move e faz 1 ataque corpo a corpo 1d20 + Investigação, Dano de Engenho do Núcleo e salvaguarda. Protetor cura temporariamente aliado adjacente em Dano de Campo.', acao: 'Ação Padrão', uso: '1 vez por descanso curto' },
        { nome: 'Linha de Montagem', nivel: 17, desc: 'Pode manter 2 Obras ao mesmo tempo, cada uma ocupando 1 Encaixe. Torreta e Muralha passam a ser montadas com ação bônus.', acao: 'Passiva' },
        { nome: 'Fortaleza', nivel: 20, desc: 'Ação completa, 0 PE, 12m, cúpula de 15m de diâmetro por 3 turnos, 1 vez por descanso longo. Usa 1 Núcleo seu. Aliados têm RD 5 e cobertura parcial. No início do turno de cada inimigo dentro, o alvo faz salvaguarda: falha sofre 6d6 e efeito; sucesso sofre metade.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
      ]
    },
    'Joalheiro': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Engaste Vivo', nivel: 6, desc: 'Engasta Joia Rara, Avançada ou Complexa em um Encaixe sem gastar Cargas. O Engenho recebe +1d6, +2d6 ou +3d6; Protetor recebe o mesmo bônus em PV temporários. Emprestar prende uma Joia na arma ou armadura de aliado por 4 turnos: arma adiciona 1d4, 1d6 ou 1d8 do tipo da Joia no primeiro acerto por turno; armadura concede RD 2, 3 ou 4.', acao: 'Ação Bônus / Passiva' },
        { nome: 'Facetas', nivel: 9, desc: 'Ação padrão, 8 PE, você e aliados a até 6m por 4 turnos. Escolhe Ígneo, Gélido, Voltaico ou Cinético presente em Encaixe seu. Alvos recebem RD 3 ao tipo e, uma vez por turno, o primeiro ataque que acertar causa +1d6 do mesmo tipo.', acao: 'Ação Padrão', uso: '8 PE' },
        { nome: 'Refração', nivel: 13, desc: 'Uma vez por turno, quando Engenho feito com Joia atinge ou afeta inimigo, aliado escolhido a até 9m recebe PV temporários iguais a 2 × Bônus de Classe: 8 no nível 13, 10 do nível 15 em diante.', acao: 'Passiva' },
        { nome: 'Resplendor', nivel: 17, desc: 'Ação padrão, 16 PE, 1 vez por descanso curto, você e aliados a até 9m recebem 8d6 PV temporários e perdem 1 condição negativa leve à sua escolha: Cegueira, Surdez, Enfraquecido ou Desprevenido.', acao: 'Ação Padrão', uso: '1 vez por descanso curto' },
        { nome: 'Coração Prismático', nivel: 20, desc: 'Ação completa, 0 PE, 1 vez por descanso longo, você e aliados a até 9m por 3 turnos recebem RD 5 a todo dano. Uma vez por turno, o primeiro ataque ou Engenho que acertar causa +2d6 do tipo de um Núcleo seu à escolha. Ignora a regra de Quente.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
      ]
    },
  }
};

HABILIDADES.Clérigo = {
  base: [
    { nome: 'Preces', nivel: 1, desc: 'Ação bônus em combate ou ritual de 1 minuto fora dele. Paga o Custo de Graça por Prece e escolhe uma criatura em 9m: Amparo cura 1 Dado de Graça + Sabedoria ao cair abaixo da metade dos PV; Égide reduz dano de ataque ou efeito em 2 × Bônus de Classe + Sabedoria; Pureza remove uma condição leve na hora e dá imunidade até o fim do próximo turno. Você mantém 2 Preces ativas no nível 1, 3 no 5, 4 no 9, 5 no 13 e 6 no 17. Cada criatura só pode ter uma Prece de cada vez; uma respondida some, pode ser rezada novamente desde o próximo turno, não gasta reação e permanece até ser respondida ou o fim da cena, máximo 1 hora. Se você cair a 0 PV elas continuam; se morrer somem.', acao: 'Ação Bônus / 1 minuto', evo: 'Nível 9 Fé Inabalável: Amparo cura 2 Dados de Graça abaixo de 1/4 dos PV; Égide converte crítico em acerto normal antes da redução; Pureza também cobre condições avançadas.' },
    { nome: 'Centelha Sagrada', nivel: 1, desc: 'Ação padrão, custa o Custo de Graça, alcance 12m: ataque mágico com Conjurar contra a CA. Acerto causa 1 Dado de Graça + Sabedoria de dano radiante. Com ação livre e sem custo, seu símbolo sagrado brilha em área de 9m até você apagá-lo.', acao: 'Ação Padrão' },
    { nome: 'Palavra Restauradora', nivel: 2, desc: 'Ação padrão, custo Custo de Graça + 1 PE, alcance 9m: cura 1 Dado de Graça + Sabedoria em PV de uma criatura orgânica visível ou audível e a acorda se estiver Morrendo. Não funciona em mortos-vivos ou construtos. O mesmo alvo só recebe a Palavra uma vez por rodada.', acao: 'Ação Padrão', evo: 'Nível 12: pode usar como ação bônus uma vez por turno.', pe: 2 },
    { nome: 'Repelir Profano', nivel: 3, desc: 'Ação padrão, custo Custo de Graça + 1 PE, raio de 9m: mortos-vivos e criaturas profanas fazem Vontade contra sua CD. Na falha ficam Amedrontados por 2 turnos e sofrem 1 Dado de Graça de dano radiante; sucesso sofre metade e não fica Amedrontado.', acao: 'Ação Padrão', evo: 'Nível 9: dano sobe para 2 Dados de Graça, duração para 3 turnos e mortos-vivos de ND menor ou igual à metade do seu nível são destruídos ao falhar.', pe: 2 },
    { nome: 'Bênção', nivel: 5, desc: 'Ação bônus, custo Custo de Graça + 1 PE, alcance 9m: até 3 criaturas, você incluído, recebem +1 em ataques e salvaguardas por 4 turnos. Só pode haver uma Bênção sua ativa por vez.', acao: 'Ação Bônus', pe: 3, evo: 'Nível 13: o bônus sobe para +2.' },
    { nome: 'Santuário', nivel: 7, desc: 'Ação bônus por 6 PE, alcance 9m: protege uma criatura por 2 turnos. Um inimigo que tentar atacá-la ou usar efeito de alvo único nela faz Vontade contra sua CD uma vez por turno; falha escolhe outro alvo ou perde a ação se não houver outro. Sucesso age normalmente. Termina se o protegido atacar ou causar dano e não protege efeitos em área.', acao: 'Ação Bônus', pe: 6 },
    { nome: 'Fé Inabalável', nivel: 9, desc: 'Torna suas Preces mais fortes: Amparo cura 2 Dados de Graça + Sabedoria se o alvo ficar abaixo de 1/4 dos PV; Égide converte acerto crítico em acerto normal antes da redução; Pureza também remove Apavorado, Atordoado, Paralisado, Imóvel e Hemorragia.', acao: 'Passiva' },
    { nome: 'Milagre', nivel: 12, desc: 'Ação completa por 10 PE, alcance 9m ao seu redor, uma vez por descanso longo. Escolha Graça Derramada: todos os aliados recuperam 3 Dados de Graça + Sabedoria em PV e removem 1 condição leve, acordando quem estiver Morrendo; ou Muralha de Fé: por 3 turnos aliados têm RD igual ao seu Bônus de Classe e vantagem em salvaguardas contra medo.', acao: 'Ação Completa', pe: 10, uso: '1 vez por descanso longo' },
  ],
  caminhos: {
    'Aurora': {
      proficiencias: 'Dano radiante e luz solar',
      habs: [
        { nome: 'Prece de Fulgor', nivel: 6, desc: 'Prece de Custo de Graça. Gatilho: um inimigo acerta corpo a corpo na criatura protegida. O atacante faz Constituição contra sua CD; falha sofre 1 Dado de Graça de dano radiante e fica Cego até o fim do próximo turno, sucesso sofre metade sem Cegueira.', acao: 'Prece', custo: 'Custo de Graça' },
        { nome: 'Domo de Luz', nivel: 9, desc: 'Ação padrão por 8 PE, uma vez por descanso curto: esfera de 6m de raio a até 18m por 4 turnos. Remove escuridão não-mágica, impede esconderijo com invisibilidade, penumbra ou escuridão e conta como luz solar. Mortos-vivos e profanos que iniciam turno fazem Constituição; falha sofre 1 Dado de Graça + Sabedoria de dano radiante, sucesso metade. Aliados ganham vantagem contra Cegueira e +2 em Percepção.', acao: 'Ação Padrão', pe: 8, uso: '1 vez por descanso curto' },
        { nome: 'Alvorecer', nivel: 13, desc: 'Ação padrão por 12 PE, uma vez por descanso curto: esfera de 4,5m de raio a até 18m. Inimigos fazem Reflexos; falha sofre 2 Dados de Graça de dano radiante e Cegueira até o fim do próximo turno, sucesso metade sem Cegueira. Aliados na área recuperam 1 Dado de Graça + Sabedoria em PV.', acao: 'Ação Padrão', pe: 12, uso: '1 vez por descanso curto' },
        { nome: 'Auréola', nivel: 17, desc: 'Ação bônus por 16 PE, uma vez por descanso longo, por 4 turnos: Centelha Sagrada pode ser usada como bônus uma vez por turno pelo custo normal; suas Centelhas ignoram cobertura parcial e RD radiante; no início de seu turno, inimigos a 3m fazem Constituição contra sua CD, ficando Cegos até o fim do turno na falha.', acao: 'Ação Bônus', pe: 16, uso: '1 vez por descanso longo' },
        { nome: 'Aurora Eterna', nivel: 20, desc: 'Ação completa, 0 PE, 1 vez por descanso longo, área de 18m que acompanha você por 3 turnos. No início de cada turno seu, aliados recuperam 1 Dado de Graça + Sabedoria em PV e recebem +2 em ataques até o início do próximo turno seu. Inimigos fazem Constituição; falha sofre 2 Dados de Graça de dano radiante e Cegueira, sucesso metade sem Cegueira. Mortos-vivos e profanos fazem com desvantagem e sofrem +1 Dado de Graça extra na falha.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
      ]
    },
    'Rebanho': {
      proficiencias: 'Proteção e cura coletiva',
      habs: [
        { nome: 'Prece de Renovo', nivel: 6, desc: 'Prece de Custo de Graça. Gatilho: início de cada turno da criatura enquanto estiver abaixo da metade dos PV máximos. Resposta: recupera 1 Dado de Graça em PV. Responde até 3 vezes, uma por turno da criatura, e só então some.', acao: 'Prece', custo: 'Custo de Graça' },
        { nome: 'Aura do Rebanho', nivel: 9, desc: 'Você e aliados a 6m têm RD igual à metade do seu Bônus de Classe, arredondada para cima: RD 2 entre níveis 9 e 14 e RD 3 entre 15 e 20. Ao curar aliado na aura com Palavra Restauradora, ele ganha PV temporários iguais à sua Sabedoria. A aura some enquanto você estiver inconsciente.', acao: 'Passiva' },
        { nome: 'Oração Comunal', nivel: 13, desc: 'Ação padrão por 12 PE, uma vez por descanso curto: você e aliados em raio de 9m recuperam 2 Dados de Graça + Sabedoria em PV e removem 1 condição leve. Alvos Morrendo acordam.', acao: 'Ação Padrão', pe: 12, uso: '1 vez por descanso curto' },
        { nome: 'Prece Coletiva', nivel: 17, desc: 'Ação padrão por 2 × Custo de Graça, alcance 9m, uma vez por descanso curto: reza Amparo, Égide, Pureza ou Renovo em até 4 criaturas de uma vez, pagando apenas o preço de 2 Preces. Essas Preces não contam no limite ativo.', acao: 'Ação Padrão', uso: '1 vez por descanso curto' },
        { nome: 'Graça Plena', nivel: 20, desc: 'Ação completa, 0 PE, uma vez por descanso longo: você e aliados a até 15m por 3 turnos têm RD 5 contra todo dano. No início do turno de cada um, recuperam 1 Dado de Graça + Sabedoria em PV e removem 1 condição leve.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
      ]
    },
    'Limiar': {
      proficiencias: 'Vida, morte e ressurreição',
      habs: [
        { nome: 'Prece de Retorno', nivel: 6, desc: 'Prece por 2 × Custo de Graça. Gatilho: a criatura é reduzida a 0 PV. Resposta: volta com 1 Dado de Graça + Sabedoria em PV e não entra em Morrendo. Cada criatura recebe esta resposta apenas 1 vez por cena.', acao: 'Prece', custo: '2 × Custo de Graça' },
        { nome: 'Vigília do Limiar', nivel: 9, desc: 'Aura de 9m enquanto você estiver consciente. Aliados Morrendo dentro já começam com 2 sucessos na salvaguarda contra a morte e fazem os testes seguintes com vantagem. Inimigo que tente Finalizar aliado Morrendo na aura faz Vontade contra sua CD: falha perde o ataque, sucesso finaliza normalmente.', acao: 'Passiva' },
        { nome: 'Coro dos Ancestrais', nivel: 13, desc: 'Ação padrão por 12 PE: aura de 4,5m ao seu redor por 4 turnos. Ao entrar na aura e no início do turno de cada inimigo nela, no máximo uma vez por turno, o alvo faz Vontade. Falha sofre 1 Dado de Graça de dano necrótico e deslocamento pela metade até o fim do turno; sucesso sofre metade sem lentidão.', acao: 'Ação Padrão', pe: 12, uso: 'Só pode haver 1 Coro ativo' },
        { nome: 'Chamado de Volta', nivel: 17, desc: 'Ação completa por 16 PE e toque, uma vez por descanso longo: traz de volta criatura morta há no máximo 1 minuto e com corpo inteiro. Vem com metade dos PV máximos e fica Cansada até o próximo descanso longo. A alma precisa aceitar; não funciona em mortos-vivos, Decomposição total ou corpo destruído.', acao: 'Ação Completa', pe: 16, uso: '1 vez por descanso longo' },
        { nome: 'Passagem Aberta', nivel: 20, desc: 'Ação completa, 0 PE, uma vez por descanso longo: área de 15m acompanha você por 3 turnos. Todo aliado que cair a 0 PV volta imediatamente com 1 Dado de Graça + Sabedoria em PV, sem Morrendo, uma vez por aliado. Inimigos não recuperam PV e fazem Vontade no início de cada turno; falha sofre 2 Dados de Graça de dano necrótico e fica Enfraquecido até o fim do turno, sucesso sofre metade sem Enfraquecido.', acao: 'Ação Completa', uso: '1 vez por descanso longo' },
      ]
    }
  }
};

HABILIDADES.Bárbaro = {
  base: [
    { nome: 'Brasa', nivel: 1, desc: 'Contador de combate que começa em 0 e vai até 2 + Bônus de Classe. Zera ao fim do combate. Ganha 1 Brasa ao sofrer dano (máximo 2 por rodada), ao acertar crítico ou reduzir uma criatura a 0 PV (1 vez por turno), ou no início do turno com menos de 2 Brasa. Faísca: com 1+ Brasa, ataques corpo a corpo causam + Bônus de Classe de dano. Pele Rija: com 2+ Brasa, RD 1 físico; RD 2 com 4+ e RD 3 com 6+. Chama: com 3+, o primeiro acerto por turno causa +1 Dado de Fúria.', acao: 'Passiva' },
    { nome: 'Dor Devolvida', nivel: 1, desc: 'Ao acertar um ataque corpo a corpo, gaste 1 ou 2 Brasa à sua escolha para causar +1 Dado de Fúria de dano por Brasa gasta, do mesmo tipo do ataque. Declare após acertar e antes de rolar o dano. Dados somam em críticos, mas não são multiplicados.', acao: 'Ação Livre' },
    { nome: 'Cauterizar', nivel: 2, desc: 'Gaste 1 PE e 2 Brasa para recuperar 2 Dados de Fúria + seu bônus de Vigor em PV, sem passar do máximo, e encerra um Sangramento ou reduz uma Hemorragia a Sangramento.', acao: 'Ação Bônus', pe: 1, uso: '1 vez por rodada' },
    { nome: 'Brado de Guerra', nivel: 3, desc: 'Gaste 2 PE para afetar inimigos que possam te ouvir em 4,5m ao redor. Cada alvo faz Vontade contra sua CD. Na falha fica Amedrontado até o início do seu próximo turno: desvantagem para te atacar e deslocamento pela metade ao se aproximar. Na evolução do nível 13, o alcance passa a 9m e o efeito dura até o fim do próximo turno do alvo.', acao: 'Ação Bônus', pe: 2, uso: '1 vez por combate', evo: 'Nível 13: alcance de 9m; duração até o fim do próximo turno do alvo.' },
    { nome: 'Ataque Extra', nivel: 5, desc: 'Enquanto tiver 2+ Brasa e usar a ação Atacar com arma corpo a corpo ou desarmado, faz 1 ataque extra. A Brasa é conferida ao declarar a ação. No nível 9, com 4+ faz 2 extras. No nível 15, com 6+ faz 3 extras. Não se acumula com outras fontes; vale o maior.', acao: 'Passiva', evo: 'Nível 9: 2 ataques extras com 4+ Brasa | Nível 15: 3 ataques extras com 6+ Brasa.' },
    { nome: 'Cicatrizes', nivel: 7, desc: 'Na primeira vez por cena em que sofrer dano de um tipo, ganha RD 2 contra esse tipo até o fim da cena. Guarda até 3 tipos por cena. A RD soma com a Pele Rija em dano físico. Tipos incluem corte, perfurante, impacto, queimante, congelante, eletrizante e químico.', acao: 'Passiva', evo: 'Nível 15: RD 3 contra cada tipo protegido.' },
    { nome: 'Última Brasa', nivel: 9, desc: 'Como reação, ao gastar 3 Brasa, quando um ataque ou efeito fosse reduzir seus PV a 0 e não causar morte instantânea, você fica com 1 PV, ganha PV temporários iguais ao seu nível + bônus de Vigor até o fim do combate e ignora Dano Brutal desse golpe. Uso 1 vez por descanso longo; no nível 17 passa a 1 vez por descanso curto.', acao: 'Reação', uso: '1 vez por descanso longo', evo: 'Nível 17: passa a 1 vez por descanso curto.' },
    { nome: 'Rompante', nivel: 12, desc: 'Gaste 10 PE e 4 Brasa para pisar e liberar a dor em raio de 4,5m. Cada inimigo faz Reflexos contra sua CD; na falha sofre 5d8 de dano de impacto e fica Caído, na sucesso sofre metade e não cai.', acao: 'Ação Padrão', pe: 10, uso: '1 vez por combate' },
  ],
  caminhos: {
    'Baluarte': {
      proficiencias: 'Caminho dedicado à proteção do grupo',
      habs: [
        { nome: 'Tomar o Golpe', nivel: 6, desc: 'Reação por 2 PE, uma vez por rodada: quando um aliado a até 6m for alvo de um ataque, antes de saber o resultado você se move até 3m, sem provocar ataques de oportunidade, para um espaço ao lado dele. O ataque passa a ter você como alvo e usa o mesmo teste contra sua CA. Se acertar, você sofre o dano reduzido em 1 Dado de Fúria, antes da RD.', acao: 'Reação', pe: 2, uso: '1 vez por rodada' },
        { nome: 'Grito de Desafio', nivel: 9, desc: 'Ação bônus por 8 PE: até 3 inimigos em 12m que possam te ouvir fazem Vontade contra sua CD por 2 turnos. Na falha, têm desvantagem em ataques contra criaturas que não sejam você. Você ganha 1 Brasa por alvo que falhar, até 2.', acao: 'Ação Bônus', pe: 8, uso: '2 turnos' },
        { nome: 'Muralha Viva', nivel: 13, desc: 'Aliados a até 3m de você recebem +1 de CA e a mesma RD física que sua Pele Rija está concedendo no momento. Se você gastar ou perder a Brasa necessária, a RD deles cai junto.', acao: 'Passiva' },
        { nome: 'Rochedo', nivel: 17, desc: 'Ação bônus por 16 PE, uma vez por descanso curto, por 3 turnos: RD 4 contra todo dano, imunidade a Caído, Empurrado e Agarrado, e quem acertar você em corpo a corpo sofre 1 Dado de Fúria de dano de impacto. A RD soma com Pele Rija e Cicatrizes nos danos físicos.', acao: 'Ação Bônus', pe: 16, uso: '1 vez por descanso curto', duracao: '3 turnos' },
        { nome: 'Último a Cair', nivel: 20, desc: 'Ação completa, uma vez por descanso longo: você e aliados a até 12m por 3 turnos. Na primeira vez em que cada criatura afetada cair a 0 PV durante a duração, fica com 1 PV e ganha 20 PV temporários; o dano excedente é ignorado. Cada vez que isso acontecer, você ganha 2 Brasa.', acao: 'Ação Completa', uso: '1 vez por descanso longo', duracao: '3 turnos' },
      ]
    },
    'Frenesi': {
      proficiencias: 'Caminho dedicado à velocidade e ao risco',
      habs: [
        { nome: 'Chama Alta', nivel: 6, desc: 'Seu máximo de Brasa sobe em 2. Com 4 ou mais Brasa, você ganha +3m de deslocamento. Fúria Cega: no início do seu turno, se estiver com mais Brasa que o máximo normal da classe, faça Vontade CD 14. Na falha, até o fim do turno precisa se mover até o inimigo mais próximo e atacá-lo, nunca um aliado, e não pode usar habilidades que gastem PE.', acao: 'Passiva' },
        { nome: 'Cobrar em Sangue', nivel: 9, desc: 'Ação livre, uma vez por turno: perde PV iguais a 2 × seu Bônus de Classe e ganha 1 Brasa. O dano não é reduzido por RD e não pode deixá-lo abaixo de 1 PV.', acao: 'Ação Livre', uso: '1 vez por turno' },
        { nome: 'Dança de Cinzas', nivel: 13, desc: 'Ação padrão por 12 PE, uma vez por combate: mova-se até 9m sem provocar ataques de oportunidade e faça até 3 ataques corpo a corpo contra alvos diferentes que fiquem ao alcance da arma durante o movimento. Se acertar pelo menos 2 alvos diferentes, ganha 2 Brasa. Não soma com Ataque Extra nesta ação.', acao: 'Ação Padrão', pe: 12, uso: '1 vez por combate' },
        { nome: 'Combustão', nivel: 17, desc: 'Ação bônus por 16 PE, uma vez por descanso longo, por 2 turnos: ganha 1 Ação Padrão adicional em cada turno, sem Ações Bônus ou Reações extras. Ao fim, fica Cansado até o fim do próximo turno.', acao: 'Ação Bônus', pe: 16, uso: '1 vez por descanso longo', duracao: '2 turnos' },
        { nome: 'Pira Viva', nivel: 20, desc: 'Ação completa, uma vez por descanso longo, por 3 turnos: a Brasa vai ao máximo. No início de cada turno seu, ganha 2 Brasa além do Pavio. Seus golpes corpo a corpo causam +1 Dado de Fúria de dano queimante e deixam o alvo Queimando (baixo). Você é imune a Amedrontado e Apavorado e não faz salvaguarda da Fúria Cega. Ao fim, a Brasa cai a 0 e você fica Cansado.', acao: 'Ação Completa', uso: '1 vez por descanso longo', duracao: '3 turnos' },
      ]
    },
    'Quebra-Colosso': {
      proficiencias: 'Caminho dedicado a criaturas grandes e chefes',
      habs: [
        { nome: 'Medir o Gigante', nivel: 6, desc: 'Você sempre sabe se uma criatura é Alvo Maior. Alvo Maior é criatura Grande ou maior, ou com ND maior que seu nível menos 2. Contra um Alvo Maior, seu primeiro acerto de cada turno causa +1 Dado de Fúria de dano sem gastar Brasa. Soma-se à Chama.', acao: 'Passiva' },
        { nome: 'Escalar o Colosso', nivel: 9, desc: 'Ação de Movimento, sem custo de PE: escolha 1 Alvo Maior ao seu lado e role Atletismo contra a Força dele. Na falha, nada acontece e você perde apenas a ação de movimento. No sucesso, agarra-se ao alvo até 3 turnos ou até se soltar; você tem vantagem nos ataques contra ele e ele tem desvantagem nos ataques contra você. Se ele se mover, você vai junto. Ele pode gastar ação padrão e Força contra seu Atletismo para sacudi-lo; na falha nada acontece, no sucesso você cai Caído ao lado dele sem dano.', acao: 'Ação de Movimento' },
        { nome: 'Quebra-Casco', nivel: 13, desc: 'Seus ataques contra Alvo Maior ignoram RD igual ao seu Bônus de Classe. Contra Alvo Maior, Dor Devolvida pode gastar até 3 Brasa por golpe, em vez de 2.', acao: 'Passiva' },
        { nome: 'Derrubar o Gigante', nivel: 17, desc: 'Ação completa por 16 PE, uma vez por descanso curto: faça um ataque com vantagem. Se acertar, causa o dano normal + 6d10 do mesmo tipo, ou +8d10 se o alvo for Alvo Maior. Depois o alvo faz Força contra sua CD. Na falha fica Caído e perde a reação até o próximo turno dele; no sucesso sofre apenas o dano.', acao: 'Ação Completa', pe: 16, uso: '1 vez por descanso curto' },
        { nome: 'Matador de Titãs', nivel: 20, desc: 'Ação completa, uma vez por descanso longo, por 3 turnos: contra Alvo Maior seus ataques têm vantagem e ignoram toda RD. Os Dados de Fúria da Chama e de Medir o Gigante valem o máximo no seu primeiro acerto de cada turno. Quando reduzir um Alvo Maior a 0 PV nesse período, recupera PV iguais ao seu nível.', acao: 'Ação Completa', uso: '1 vez por descanso longo', duracao: '3 turnos' },
      ]
    }
  }
};

HABILIDADES.Guerreiro = {
  base: [
    { nome: 'Controle', nivel: 1, desc: 'Você respira fundo e foca na precisão do golpe. Concede +2 no próximo ataque com arma neste turno e +2 nas reações de Bloquear por 1 minuto. (Custo: 3 PE)', acao: 'Ação Bônus', evo: 'Nível 9: bônus em Bloquear sobe para +4 | Nível 11: +6' },
    { nome: 'Entrada Explosiva', nivel: 1, desc: 'Desloca-se até 4,5m em direção a um inimigo sem provocar ataques de oportunidade. Se acertar um ataque corpo a corpo neste turno, ganha PV Temporários igual ao Modificador de Constituição até o fim do combate. (Custo: 2 PE)', acao: 'Ação Bônus' },
    { nome: 'Ataque Preciso', nivel: 2, desc: 'Ao acertar um ataque, pode gastar PE para causar +1d6 de dano adicional neste golpe. Não cumulativo com Pancada Potente.', acao: 'Nenhuma (ativada ao acertar)', evo: 'Nível 3: +1d8 | Nível 6: +1d10 | Nível 9: +2d6 | Nível 11: +4d4' },
    { nome: 'Pancada Potente', nivel: 3, desc: 'Ao acertar um ataque corpo a corpo, pode gastar PE para adicionar +5 de dano fixo. Não cumulativo com Ataque Preciso.', acao: 'Nenhuma (ativada ao acertar)', evo: 'Nível 7: +8 | Nível 11: +9' },
    { nome: 'Ataque Extra', nivel: 5, desc: 'Gastando PE, ao acertar um ataque pode atacar +1 vez com a mesma ação.', acao: 'Passiva', ativavel: true, evo: 'Nível 9: +2 ataques | Nível 15: +3 ataques' },
    { nome: 'Bônus Coerente', nivel: 7, desc: '1x por Descanso Curto: realiza 1 Ação Bônus adicional em qualquer momento do seu turno, ultrapassando o limite normal do sistema.', acao: 'Passiva', evo: 'Nível 13: 3 usos por Descanso Longo (máx. 1 uso por turno).' },
    { nome: 'Contra-partida', nivel: 9, desc: 'Gastando PE de uma habilidade de nível 9, 1x por Descanso Longo: realiza uma Ação Padrão adicional no seu turno atual. Não reinicia deslocamento nem concede Ações Bônus ou Reações extras.', acao: 'Nenhuma (ativada no seu turno)' },
    { nome: 'Instinto Nato', nivel: 12, desc: 'Ao sofrer dano de um ataque: reduz o dano em Nível + Força e pode mover-se até 1,5m sem provocar ataques de oportunidade após esse ataque.', acao: 'Reação' },
  ],
  caminhos: {
    'Capitão': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Talento Nato', nivel: 6, desc: 'Escolha um Talento adicional da categoria de Guerreiro. Um capitão deve estar sempre preparado.', acao: 'Passiva' },
        { nome: 'Avanço Primário', nivel: 9, desc: 'Em iniciativa você ganha +5.', acao: 'Passiva', evo: 'Nível 12: +8 | Nível 16: pode escolher sua posição na ordem do turno na primeira rodada.' },
        { nome: 'Revigorar', nivel: 13, desc: 'Cura 2d6 + Constituição de PV. Usável 1x por batalha.', acao: 'Ação Bônus', evo: 'Nível 15: 2d8 + Constituição | Nível 17: 2d10 + Constituição' },
        { nome: 'Barricada de Ferro', nivel: 17, desc: 'Se impõe na frente de batalha chamando a atenção dos inimigos. Aliados com turno antes do seu ganham +2 CA. Encerra se você ficar desacordado ou fora de cena.', acao: 'Passiva' },
        { nome: 'Grito de Guerra', nivel: 20, desc: 'Aliados que escutam recebem Vantagem em todas as rolagens de ataque e +5 no dano por 1 minuto (4 turnos). Não acumulativo.', acao: 'Ação Padrão' },
      ]
    },
    'Desordem': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Movimento Inesperado', nivel: 6, desc: 'Uma vez por turno, após realizar uma ação de ataque, move até 1,5m sem gastar deslocamento e sem provocar ataques de oportunidade. Criaturas não recebem bônus por flanquear você.', acao: 'Passiva' },
        { nome: 'Agente Caótico', nivel: 9, desc: 'Ao acertar um ataque, gastando PE, escolha um efeito: empurrar o alvo 1,5m; trocar de posição com o alvo; reduzir o deslocamento do alvo pela metade até o próximo turno; ou receber +1,5m de deslocamento até o fim do turno.', acao: 'Passiva' },
        { nome: 'Ritmo Quebrado', nivel: 13, desc: 'Uma vez por turno, quando uma criatura errar um ataque contra você, escolha: mover-se 1,5m; empurrar o atacante 1,5m (tamanho médio ou menor); receber +2 no próximo ataque contra ele; ou impedir que ele realize Ataques de Oportunidade até o próximo turno. Pode ainda declarar contra-atacar ou bloquear após o resultado do dado.', acao: 'Passiva' },
        { nome: 'Colapso da Formação', nivel: 17, desc: 'Por 3 turnos: aliados em até 6m não podem ser flanqueados nem receber ataques de oportunidade; inimigos em até 6m não recebem bônus não-mágicos de aliados; a cada ataque acertado, pode mover o alvo 1,5m.', acao: 'Ação Completa' },
        { nome: 'Efeito Borboleta', nivel: 20, desc: 'Por 1 minuto: aliados em até 9m movem 1,5m sem provocar ataques de oportunidade quando um inimigo os errar; uma criatura perde a Reação por um turno caso erre você; um aliado em até 9m pode fazer um ataque de oportunidade imediato quando você acertar um ataque.', acao: 'Ação Completa' },
      ]
    },
    'Impacto': {
      proficiencias: 'Nenhuma adicional',
      habs: [
        { nome: 'Comungando de Guerrilha', nivel: 6, desc: 'Escolha um estilo de luta. Caso já possua um, pode evoluí-lo em 2 níveis.', acao: 'Passiva' },
        { nome: 'Estrondo', nivel: 9, desc: 'Proeza muscular: arremessa o alvo 4,5m causando 3d6 + Força de dano. Se ele colidir com uma superfície sólida, cria um tremor em área de 3m — +2d6 para quem estiver a 1,5m e +1d6 para quem estiver a 3m, além de aplicar Desprevenido por um turno a quem estiver na área.', acao: 'Ação Padrão' },
        { nome: 'Ataque Focado', nivel: 13, desc: 'Ao acertar dois ataques consecutivos no mesmo oponente, entra em "Foco Letal": o terceiro ataque em diante contra esse alvo recebe +2 no acerto e +1d6 de dano extra. Encerra ao errar, atacar alvo diferente ou se distanciar voluntariamente.', acao: 'Nenhuma (ativada no seu turno)' },
        { nome: 'Finalização Esmagadora', nivel: 17, desc: 'Uma vez por turno, após dois ou mais ataques consecutivos acertados no mesmo alvo (com Foco Letal ativo), pode gastar PE para que o próximo golpe cause +3d8 de dano adicional de impacto e arremesse o alvo 3m, aplicando a condição Derrubado.', acao: 'Nenhuma (ativada no seu turno)' },
        { nome: 'Epicentro', nivel: 20, desc: 'Por 3 turnos: fica imune às condições Derrubado, Empurrado e Agarrado. Todo ataque corpo a corpo acertado ignora resistências a dano físico do alvo e reduz o deslocamento dele pela metade no próximo turno.', acao: 'Ação Padrão' },
      ]
    },
  }
};

HABILIDADES.Paladino = {
  base: [
    { nome: 'Votos', nivel: 1, pe: 1, desc: 'Ação livre 1 vez por turno: no início da cena jura Escudo, Lâmina ou Penitência por 1 PE até o fim da cena. O Voto ativo concede Cláusula, Graça e futuro Cumprido. Jurar outro quebra o anterior. Quebrar encerra a Graça, causa 1 Dado de Voto de dano psíquico sem RD e perde a Reação até o próximo turno; efeito fora do controle não gera culpa.', acao: 'Ação Livre' },
    { nome: 'Voto do Escudo', nivel: 1, desc: 'Cláusula: termina cada turno seu a até 3m de um aliado de pé. Graça: +1 CA, +2 a partir do nível 9, e 1 vez por rodada pode Interpor para trocar de lugar com aliado a 3m. Interpor impede ataque de oportunidade e compara o dano com sua CA; reduz dano em 1 DV se acertar. Cumprido: você e aliados a 6m recuperam 1 DV + Carisma em PV.', acao: 'Passiva' },
    { nome: 'Voto da Lâmina', nivel: 1, desc: 'Ao jurar, escolhe uma criatura hostil como Alvo. Só ataca o Alvo ofensivamente e só usa reações defensivas contra outros. Graça: +1 no ataque contra o Alvo, +2 a partir do nível 9; Castigo Sagrado contra o Alvo rola DV duas vezes e fica o maior. Nível 9: 1 ataque adicional por 2 PE; nível 17: até 2 extras por 2 PE cada. Cumpre-se ao reduzir o Alvo a 0 PV, recuperando PE igual a 1 DV.', acao: 'Passiva' },
    { nome: 'Voto da Penitência', nivel: 1, desc: 'Cláusula: não recupera PV de nenhuma fonte e pode recusar cura. Graça: Mãos Consagradas pode pagar PV em vez de PE, 3 PV por PE, e cura 2 DV em vez de 1. 1 vez por rodada recupera PE igual ao Bônus de Classe ao sofrer dano de ataque. Cumprido: recupera 2 DV de PV.', acao: 'Passiva' },
    { nome: 'Castigo Sagrado', nivel: 1, desc: 'Ao acertar ataque corpo a corpo com arma, pode gastar 1 PE (2 no 5–8, 3 no 9–12, 4 no 13–16 ou 5 no 17–20) uma vez por turno para causar +1 DV de dano radiante. Mortos-vivos e criaturas de Místico Escuridão recebem +1d6.', acao: 'Nenhuma (ativada ao acertar)' },
    { nome: 'Mãos Consagradas', nivel: 2, pe: 2, desc: 'Ação padrão, toque, custa 2 PE (3 no 5–8, 4 no 9–12, 5 no 13–16, 6 no 17–20). Cura 1 DV + Carisma em PV até o máximo e estanca Sangramento. Apenas 1 vez por rodada em uma criatura; não funciona em mortos-vivos ou construtos. Evolui no nível 12 para ação bônus.', acao: 'Ação Padrão' },
    { nome: 'Aura de Devoção', nivel: 3, desc: 'Você tem vantagem contra Amedrontado e Apavorado em raio de 3m enquanto consciente. Aliados na aura recebem +1 em salvaguardas contra esses estados e efeitos mentais. Evolui no nível 9 para raio de 6m e bônus de aliados de +2.', acao: 'Passiva' },
    { nome: 'Voto Cumprido', nivel: 5, uso: '1 vez por combate', desc: 'Ação livre no seu turno: após manter o Voto por pelo menos 2 rodadas completas, cumpri-lo voluntariamente encerra o Voto e aplica seu Cumprido. Depois pode jurar um Voto novo por 1 PE. Voto da Lâmina cumpre-se imediatamente ao derrubar o Alvo.', acao: 'Ação Livre' },
    { nome: 'Magia Sagrada', nivel: 7, desc: 'Aprende 2 magias de Místico Luz ou Essência dos volumes 1–3. Usa PE no lugar de Mana: 2/4/6/10/14 PE nos volumes 1/2/3/4/5. Usa Vontade no ataque mágico e CD do Paladino em salvaguardas. Troca 1 magia conhecida por outra do mesmo volume em descanso longo. Evolui nível 12: +1 magia e volume 4; nível 17: +1 magia e volume 5.', acao: 'Passiva' },
    { nome: 'Purificar', nivel: 9, pe: 6, desc: 'Ação padrão, toque: remove Cegueira, Surdez, Amedrontado, Apavorado, Enfraquecido, Envenenado ou Sangramento sem teste. Para Hemorragia, Decomposição, Paralisado ou maldição, faz Vontade contra CD18; sucesso remove, falha permite nova tentativa no próximo turno.', acao: 'Ação Padrão' },
    { nome: 'Voto Duplo', nivel: 12, pe: 2, desc: 'Pode manter 2 Votos diferentes. Ação livre no segundo Voto custa 2 PE. Quebrar um afeta apenas ele e o outro continua; Voto Cumprido passa a valer 1 vez por combate para cada Voto. Mãos Consagradas vira ação bônus nesta evolução.', acao: 'Passiva' },
  ],
  caminhos: {
    'Baluarte': {
      proficiencias: 'Proteção, escudo e defesa coletiva',
      habs: [
        { nome: 'Brado de Guarda', nivel: 6, pe: 4, desc: 'Ação bônus, alcance 9m: até 2 inimigos fazem Vontade contra sua CD. Falha deixa o alvo com desvantagem em ataques contra criaturas que não sejam você até o fim do próximo turno; sucesso nada acontece. Não afeta criaturas sem mente.', acao: 'Ação Bônus' },
        { nome: 'Muralha Viva', nivel: 9, desc: 'Com Voto do Escudo ativo recebe RD 3 contra dano físico e Interpor deixa de gastar reação, mantendo 1 vez por rodada.', acao: 'Passiva' },
        { nome: 'Santuário do Escudo', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação padrão: crava o escudo em círculo de 6m de diâmetro por 4 turnos. Você e aliados dentro recebem +2 CA, não podem ser derrubados ou empurrados e recuperam seu bônus de Carisma em PV ao começar o turno. Se sair ou ficar Inconsciente, acaba.', acao: 'Ação Padrão', duracao: '4 turnos' },
        { nome: 'Juramento de Ferro', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Reação até 12m: ao aliado cair a 0 PV, mova-se até ele sem ataque de oportunidade e troque de lugar. Sofra o dano no lugar dele reduzido em 3 Dado de Voto. O aliado não cai; se o dano reduzir você a 0, entra em Morrendo normalmente.', acao: 'Reação' },
        { nome: 'Último Bastião', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa por 3 turnos: RD 8 contra todo dano, imunidade a Derrubado, Empurrado, Agarrado, Atordoado e Amedrontado. Aliados a 6m recebem RD4 e +2 CA. Interpor fica irrestrito e sem reação; deslocamento é 0. Ao fim, você e aliados próximos recuperam 2 DV.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    },
    'Sentença': {
      proficiencias: 'Culpa radiante e condenação',
      habs: [
        { nome: 'Retribuição', nivel: 6, desc: 'Criaturas que causam dano a você ou aliado a 9m recebem 1 marca de Culpa, até 3 por criatura e 1 por rodada. Marcas somem no fim do combate. Ao acertar uma criatura marcada, pode gastar todas como ação livre para causar +1d6 radiante por marca, +1d8 por marca a partir do nível 13.', acao: 'Passiva' },
        { nome: 'Veredito', nivel: 9, pe: 8, uso: '1 vez por combate', desc: 'Ação padrão, alcance 12m, alvo com marca: Vontade contra sua CD. Falha sofre 3d8 + 1d6 por marca de dano radiante e fica Enfraquecida até o fim do próximo turno; sucesso sofre metade e nenhuma condição. As marcas somem.', acao: 'Ação Padrão' },
        { nome: 'Tribunal de Luz', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação padrão: círculo de 6m de raio ao redor de você. Cada inimigo faz Vontade contra sua CD. Falha sofre 6d6 radiante e recebe 2 marcas de Culpa; sucesso sofre metade e recebe 1 marca.', acao: 'Ação Padrão' },
        { nome: 'Decreto', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação padrão por 3 turnos contra criatura a 18m. Vontade contra sua CD: falha fica Condenada por 3 turnos, você e aliados recebem +2 no ataque e o primeiro golpe de cada um por turno causa +2d6 radiante; sucesso Condenada até o fim do próximo turno. Não pode ficar invisível ou se esconder.', acao: 'Ação Padrão', duracao: '3 turnos' },
        { nome: 'Última Sentença', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa a 18m: Vontade contra sua CD, com desvantagem se tiver 3 marcas. Falha sofre 10d8 radiante, fica Desprevenida e Imóvel por 1 turno e cai a 0 PV se ficar em 20% dos PV máximos ou menos. Sucesso sofre metade sem condição. Chefes com ND alto sofrem +4d8 em vez de cair.', acao: 'Ação Completa' },
      ]
    },
    'Penitente': {
      proficiencias: 'Cura pela dor e luz pelo sangue',
      habs: [
        { nome: 'Ferida Aberta', nivel: 6, uso: '1 vez por turno', desc: 'Ação bônus: sofre 1 DV de PV sem redução de RD e nunca abaixo de 1 PV, então escolha Transfusão (aliado a 6m cura 1 DV), Fúria (próximo ataque com arma causa +1 DV radiante) ou Fôlego (recupera PE igual ao dano sofrido).', acao: 'Ação Bônus' },
        { nome: 'Luz da Chaga', nivel: 9, desc: 'Abaixo da metade dos PV máximos, Castigo Sagrado, Mãos Consagradas e Ferida Aberta rolam o DV duas vezes e ficam com o maior resultado.', acao: 'Passiva' },
        { nome: 'Absolvição', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação padrão com toque em aliado: remove todas condições negativas. Hemorragia, Decomposição ou maldição exigem Vontade CD18. Recupera até 2 DV em PV iguais ao dano sofrido por você desde o início do combate.', acao: 'Ação Padrão' },
        { nome: 'Cálice da Penitência', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação padrão, alcance 9m, até 4 aliados: sofre 2 DV de dano verdadeiro sem RD e nunca abaixo de 1 PV. Cada aliado recupera 2 DV + Carisma em PV e perde 1 condição negativa leve.', acao: 'Ação Padrão' },
        { nome: 'Ascensão do Penitente', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa por 3 turnos: não pode cair abaixo de 1 PV, Ferida Aberta não custa PV, ataques com arma causam +2d8 radiante 1 vez por turno e aliados a 9m recuperam 1 DV no início do turno. Ao fim sofre 2 DV de dano psíquico sem cair abaixo de 1 PV e fica Cansado até o fim do próximo turno.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    }
  }
};

HABILIDADES.Monge = {
  base: [
    { nome: 'Corpo Disciplinado', nivel: 1, desc: 'Ataques desarmados usam Combate e causam Dado de Punho + Destreza ou Força à escolha +1 de dano, crítico 19–20/1d. Com raça desarmada, usa o maior dado sem somar. Com Bastões usa Destreza e não soma o Dado de Punho. Sem armadura ou escudo, CA = 10 + Destreza + (Bônus de Classe − 1). Evolução nível 6: dano desarmado sobe de +1 para +2.', acao: 'Passiva' },
    { nome: 'Inércia', nivel: 1, desc: 'Máximo de Bônus de Classe +1. Começa com 1 em combate e zera ao fim. Ganha 1 ao usar um Bloquear ou Esquivar que funcione, ao Contra-atacar acertadamente ou ao Respirar. Respirar é ação de Movimento, 1 vez por turno. Concentrar também concede +2 Inércia.', acao: 'Passiva' },
    { nome: 'Descarga', nivel: 1, desc: '1 vez por turno após acertar ataque desarmado ou Contra-atacar, gasta Inércia como ação livre. Cada ponto soma 1 Dado de Punho, até o seu Bônus de Classe por golpe.', acao: 'Ação Livre' },
    { nome: 'Guarda Marcial', nivel: 2, desc: 'Sem arma ou escudo, Bloquear soma Bônus de Classe à CA e redução além da Constituição; Esquivar ganha +2 no teste; Contra-atacar ganha +2 no acerto e pode usar Descarga.', acao: 'Passiva' },
    { nome: 'Reação Fluida', nivel: 2, desc: 'Quando já usou reação no turno e for alvo de outro ataque, gasta 2 Inércia como ação livre para fazer outra Reação Especial. 1 vez por rodada. Evolui no nível 12 para custo de 1 Inércia.', acao: 'Ação Livre' },
    { nome: 'Manobra Encaixada', nivel: 3, desc: 'Ação livre ao acertar ataque desarmado, 1 vez por turno e custa 1 Inércia. Aplica Derrubar, Empurrar, Desarmar ou Golpe de Distração; o alvo faz a salvaguarda correspondente contra sua CD em vez do teste normal.', acao: 'Ação Livre' },
    { nome: 'Cadência', nivel: 5, desc: 'O segundo ataque desarmado da ação bônus perde a penalidade de -2 e pode ser feito mesmo após o primeiro errar. Se ambos acertarem o mesmo alvo, aplica uma Manobra Encaixada grátis, além do limite normal da Manobra. Evolui no nível 13: se ambos acertarem, faz um terceiro ataque desarmado sem penalidade como ação livre.', acao: 'Passiva' },
    { nome: 'Foco Interior', nivel: 7, desc: 'Concentrar usa apenas a ação Padrão: ainda pode usar bônus e movimento no mesmo turno. Mantém vantagem em Esquivar, reação adicional e concede +2 Inércia.', acao: 'Passiva' },
    { nome: 'Mente Serena', nivel: 9, desc: 'Vantagem contra Amedrontado, Apavorado e Atordoado. No início do turno pode gastar 2 Inércia como ação livre para encerrar Amedrontado, Apavorado, Atordoado, Cegueira ou Surdez em si.', acao: 'Ação Livre' },
    { nome: 'Respiração Plena', nivel: 12, desc: 'Respirar vira ação livre, ainda 1 vez por turno. Enquanto estiver no máximo de Inércia, recebe RD igual ao Bônus de Classe contra dano físico de Corte, Perfuração e Impacto.', acao: 'Passiva' },
  ],
  caminhos: {
    'Contragolpe': {
      proficiencias: 'Devolve golpes e estende reações',
      habs: [
        { nome: 'Resposta Pronta', nivel: 6, pe: 2, uso: '1 vez por rodada', desc: 'Reação: quando ataque corpo a corpo contra você errar por Esquivar, Bloqueio ou erro normal, faça Contra-atacar sem gastar sua reação. Aplica o bônus da Guarda Marcial e pode usar Descarga.', acao: 'Reação' },
        { nome: 'Peso Devolvido', nivel: 9, pe: 8, uso: '1 vez por combate', desc: 'Reação junto de Bloquear bem-sucedido: após a redução, o dano restante é dividido pela metade. Você sofre metade e o atacante sofre a outra metade como dano de Impacto sem teste; ele faz Força contra sua CD e cai Caído na falha.', acao: 'Reação' },
        { nome: 'Maré Reversa', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Reação contra ataque corpo a corpo que errar você: redireciona sem teste a um outro inimigo a até 3m do atacante. Ele sofre dano normal do ataque sem crítico; o novo alvo faz Reflexo contra sua CD e sofre dano inteiro na falha ou metade no sucesso.', acao: 'Reação' },
        { nome: 'Tempo Esticado', nivel: 17, pe: 16, uso: '1 vez por combate', desc: 'Ação livre no seu turno por 3 turnos: você recebe 2 reações adicionais por rodada, limitadas a Bloquear, Esquivar e Contra-atacar. Cada reação bem-sucedida concede 2 Inércia em vez de 1.', acao: 'Ação Livre', duracao: '3 turnos' },
        { nome: 'O Golpe Que Já Foi Dado', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação livre por 3 turnos: vantagem em Bloquear e Esquivar e nenhuma limitação de reação entre essas três reações especiais. Toda reação bem-sucedida causa ao atacante 2 Dados de Punho + Constituição de dano de Impacto sem teste e concede 1 Inércia. Ao fim fica Cansado até o fim do próximo turno.', acao: 'Ação Livre', duracao: '3 turnos' },
      ]
    },
    'Pontos Vitais': {
      proficiencias: 'Controle corporal e dano interno',
      habs: [
        { nome: 'Ponto Vital', nivel: 6, desc: 'Ação livre ao acertar ataque desarmado, 1 vez por turno e custa 1 Inércia. Escolhe Juntas (Enfraquecido), Nervos (Imóvel) ou Olhos (Cegueira). O alvo faz Constituição contra sua CD; na falha sofre o efeito até o fim do próximo turno, no sucesso nada ocorre.', acao: 'Ação Livre' },
        { nome: 'Nó Nervoso', nivel: 9, pe: 8, uso: '1 vez por combate', desc: 'Ataque desarmado com ação padrão. Na falha de Constituição contra sua CD o alvo fica Atordoado até o fim do próximo turno; no sucesso fica Enfraquecido até esse momento. Chefes nunca ficam Atordoados e Enfraquecem por 2 turnos na falha.', acao: 'Ação Padrão' },
        { nome: 'Fraqueza Aberta', nivel: 13, desc: '1 vez por turno, ataque desarmado contra alvo com Caído, Enfraquecido, Imóvel, Cego, Atordoado, Agarrado ou Desprevenido causa +2 Dados de Punho e margem crítica sobe em 1, de 19–20 para 18–20.', acao: 'Passiva' },
        { nome: 'Colapso Interno', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ataque desarmado. Se acertar, o alvo faz Constituição contra sua CD. Falha sofre 6d8 de dano interno que ignora RD e fica Sangrando; sucesso sofre metade e nada mais.', acao: 'Ação Padrão' },
        { nome: 'Toque dos Mil Dias', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa com ataque desarmado. Constituição contra sua CD: falha sofre 10d8 de dano interno que ignora RD e fica Atordoado por 2 turnos; zerar PV mata na hora sem salvaguarda contra morte. Sucesso sofre metade sem Atordoado. Chefes não morrem de uma vez e ficam Enfraquecidos por 2 turnos na falha.', acao: 'Ação Completa' },
      ]
    },
    'Mestre': {
      proficiencias: 'Ensino, defesa e suporte coletivo',
      habs: [
        { nome: 'Lição', nivel: 6, pe: 2, desc: 'Ação bônus, alcance 6m, até 4 turnos. Um aliado que veja ou ouça você recebe +1 em uma Constância escolhida, +2 a partir do nível 10 e +3 a partir do 15. Mantém até 2 Lições e cada aliado só tem 1. No Interlúdio, seu ensino permite Treinar permanente em 1 cena em vez de 2, 1 aliado por Interlúdio.', acao: 'Ação Bônus', duracao: '4 turnos' },
        { nome: 'Defender o Aluno', nivel: 9, pe: 4, desc: 'Reação ao atacar aliado corpo a corpo a até 6m. Move-se até 4,5m sem provocar ataque de oportunidade, coloca-se ao lado dele e Bloqueia o ataque no seu lugar usando sua CA e seu Bloquear.', acao: 'Reação' },
        { nome: 'Treino de Grupo', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação padrão por 4 turnos: aliados a até 6m recebem uma Lição na mesma Constância sem gastar suas duas Lições e ganham 1 reação adicional por rodada limitada a Bloquear, Esquivar ou Contra-atacar.', acao: 'Ação Padrão', duracao: '4 turnos' },
        { nome: 'Aula Magna', nivel: 17, pe: 16, uso: '1 vez por descanso longo', desc: 'Ação bônus, alcance 9m: 1 aliado recebe 1 Ação Padrão adicional neste turno, limitada a Atacar.', acao: 'Ação Bônus' },
        { nome: 'Escola Viva', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa, alcance 15m, por 3 turnos. Aliados na área recebem +2 em ataques, CA e salvaguardas, 1 reação especial adicional e recuperam 2d10 + Sabedoria em PV no início de cada turno. Você ganha 1 Inércia 1 vez por rodada quando um aliado afetado acertar.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    }
  }
};

HABILIDADES.Lutador = {
  base: [
    { nome: 'Punhos Treinados', nivel: 1, desc: 'Ataques desarmados e com Manopla usam Combate e causam Dado de Golpe + Força de dano de Impacto. Com Manopla ou Luvas Reforçadas, vale o maior dado e continuam os bônus do item; recebe +1 no acerto e dano. Crítico dos punhos é 20/2d. Após acertar na ação Padrão, faz um segundo ataque desarmado na ação bônus com -2 no acerto.', acao: 'Passiva', evo: 'Nível 10: os bônus sobem para +2 no ataque e +2 no dano.' },
    { nome: 'Embalo', nivel: 1, desc: 'Contador de 0 até o máximo: 3 (1–3), 4 (5–9) ou 5 (10–16) e 6 (17–20). Ganha 1 por ataque desarmado que acerta, perde 2 no fim do turno sem acerto e zera ao fim do combate. Embalo ganha depois do ataque e só é gasto no ataque seguinte. Evolução no nível 4: começa com 1; nível 9: começa com 2.', acao: 'Passiva' },
    { nome: 'Direto', nivel: 1, desc: 'Golpe: 1 Embalo. Causa +1 Dado de Golpe de dano de Impacto.', acao: 'Ação Livre' },
    { nome: 'Cabeçada', nivel: 1, desc: 'Golpe: 1 Embalo. Causa +2 Dados de Golpe, mas você sofre 1 Dado de Golpe de dano sem redução.', acao: 'Ação Livre' },
    { nome: 'Guarda de Ferro', nivel: 2, desc: 'Pode usar Bloquear sem arma ou escudo com os antebraços; a redução aumenta pelo seu Bônus de Classe. 1 vez por rodada, ao sofrer dano de ataque corpo a corpo e continuar de pé, ganha 1 Embalo.', acao: 'Reação' },
    { nome: 'Pegada', nivel: 3, desc: 'Ação livre 1 vez por turno ao acertar ataque desarmado, custa 1 Embalo. Testa Atletismo com Aptidão contra Força do alvo, até 1 tamanho acima. Sucesso deixa o alvo Agarrado; você recebe +2 nos ataques desarmados contra ele e só mantém uma criatura. Se mover, ela vai junto e seu deslocamento cai pela metade.', acao: 'Ação Livre' },
    { nome: 'Gancho', nivel: 3, desc: 'Golpe: 2 Embalo. Causa +1 Dado de Golpe. Constituição contra sua CD: falha perde a Reação até o início do próximo turno, sucesso só o dano.', acao: 'Ação Livre' },
    { nome: 'Rasteira', nivel: 3, desc: 'Golpe: 2 Embalo. Reflexo contra sua CD. Falha deixa Caído; não afeta criatura maior que Grande.', acao: 'Ação Livre' },
    { nome: 'Joelhada', nivel: 3, desc: 'Golpe: 3 Embalo. Causa +1 Dado de Golpe. Constituição contra sua CD: falha deixa Enfraquecido até o fim do próximo turno, sucesso só o dano.', acao: 'Ação Livre' },
    { nome: 'Segundo Fôlego', nivel: 5, pe: 4, uso: '1 vez por descanso curto', desc: 'Ação bônus: recupera 3 Dados de Golpe + Vigor em PV. Evolui no nível 9 para 4 Dados de Golpe + Vigor e no nível 15 para 5 Dados de Golpe + Vigor; remove Cegueira, Surdez, Enfraquecido ou Desprevenido.', acao: 'Ação Bônus' },
    { nome: 'Voadora', nivel: 7, desc: 'Golpe: 2 Embalo. Requer 4,5m movidos em linha reta na direção do alvo neste turno. Causa +2 Dados de Golpe e empurra o alvo 3m se for Médio ou menor; ao bater em obstáculo, perde a Reação até o início do próximo turno.', acao: 'Ação Livre' },
    { nome: 'Rajada', nivel: 7, desc: 'Ao usar a ação Atacar com ataques desarmados, faz 1 ataque desarmado adicional sem penalidade. Somado à ação bônus, são 3 ataques por turno. Evolução nível 13: 2 ataques adicionais, totalizando 4 por turno.', acao: 'Passiva' },
    { nome: 'Projeção', nivel: 9, pe: 8, desc: 'Ação padrão contra criatura Agarrada por você, alcance de arremesso 6m. Na falha de Reflexo contra sua CD sofre 4 Dados de Golpe + Força de dano de Impacto e fica Caída; sucesso sofre metade e continua em pé. Evolui no nível 17 para 6 Dados de Golpe + Força.', acao: 'Ação Padrão' },
    { nome: 'Cotovelada Giratória', nivel: 12, desc: 'Golpe: 3 Embalo. Faz 1 ataque desarmado contra outro inimigo a até 1,5m do alvo. Esse ataque extra não gera Embalo nem aceita Golpe.', acao: 'Ação Livre' },
    { nome: 'Torção', nivel: 12, desc: 'Golpe: 3 Embalo. Só contra criatura Agarrada por você. Causa +2 Dados de Golpe e ela não pode usar Reação ou ação bônus até o início do seu próximo turno, sem salvaguarda.', acao: 'Ação Livre' },
    { nome: 'Combinação Perfeita', nivel: 12, pe: 10, uso: '1 vez por descanso curto', desc: 'Ação padrão: faz 3 ataques desarmados seguidos contra o mesmo alvo. Cada acerto aplica 1 Golpe conhecido à sua escolha, sem gastar Embalo; as condições do Golpe continuam valendo. Cada acerto gera Embalo normalmente e ainda permite a ação bônus do combate desarmado.', acao: 'Ação Padrão' },
  ],
  caminhos: {
    'Ringue': {
      proficiencias: 'Contra-golpes, esquiva e críticos',
      habs: [
        { nome: 'Contragolpe', nivel: 6, uso: '1 vez por rodada', desc: 'Reação declarada antes do resultado de ataque corpo a corpo contra você. Se o ataque errar, faça um ataque desarmado contra o atacante sem exigir +1 em Combate; se acertar, aplica gratuitamente 1 Golpe de custo 2 ou menos.', acao: 'Reação' },
        { nome: 'Nocaute', nivel: 9, pe: 8, uso: '1 vez por combate', desc: 'Ataque desarmado. Se acertar, causa dano normal +3 Dados de Golpe e o alvo faz Constituição contra sua CD: falha fica Atordoado até o início do próximo turno; sucesso perde a Reação até esse momento. Contra Chefes, não Atordoa: remove Reação e ação bônus até o início do próximo turno.', acao: 'Ação Padrão' },
        { nome: 'Jogo de Pernas', nivel: 13, desc: 'Recebe +2 em Esquivar. Ao esquivar com sucesso ou um ataque corpo a corpo errar você por 5+, ganha 1 Embalo e pode mover até 3m sem provocar ataque de oportunidade, sem gastar deslocamento.', acao: 'Passiva' },
        { nome: 'Cruzado de Campeão', nivel: 17, desc: 'Margem crítica dos ataques desarmados sobe em 1, para 19–20. Em crítico, ganha 2 Embalo e o alvo perde a Reação até o início do seu próximo turno.', acao: 'Passiva' },
        { nome: 'Campeão Invicto', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa por 3 turnos: cada acerto dá 2 Embalo, Golpes custam 1 Embalo a menos (mínimo 1), Contragolpe funciona uma vez por criatura que errar você e você recebe +2 de CA.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    },
    'Chave': {
      proficiencias: 'Agarrar, pressionar e finalizar',
      habs: [
        { nome: 'Aperto Crescente', nivel: 6, desc: 'No início de cada turno seu, criatura Agarrada sofre 1 Dado de Golpe de dano de Impacto, mais 1 por turno seguido mantendo a mesma criatura, até máximo de 4 Dados de Golpe.', acao: 'Passiva' },
        { nome: 'Escudo Humano', nivel: 9, desc: 'Enquanto mantém criatura Agarrada, ataques à distância contra você têm desvantagem por cobertura parcial. Se um ataque à distância errar, atinge a criatura agarrada no seu lugar com o mesmo dado de dano.', acao: 'Passiva' },
        { nome: 'Suplex', nivel: 13, pe: 12, desc: 'Ação padrão contra criatura Agarrada. Vigor contra sua CD: falha sofre 6 Dados de Golpe + Força de dano de Impacto e fica Atordoada até o início do próximo turno; sucesso sofre metade e fica Caída. Contra Chefes, falha deixa apenas Caído e sem Reação até esse momento. O alvo deixa de estar agarrado.', acao: 'Ação Padrão' },
        { nome: 'Mãos de Ferro', nivel: 17, desc: 'Pode manter até 2 criaturas Agarradas e usar Pegada até 2 vezes por turno. Com duas agarradas, Aperto Crescente para em 2 Dados por alvo e Escudo Humano atinge uma delas à sua escolha. Você pode agarrar criaturas de qualquer tamanho; contra criaturas 2 ou mais tamanhos maiores, Pegada usa desvantagem.', acao: 'Passiva' },
        { nome: 'Submissão', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa contra criatura Agarrada. Vigor contra sua CD: falha cai a 0 PV e fica Inconsciente sem entrar em Morrendo; sucesso sofre 8 Dados de Golpe + Força e fica Enfraquecida por 1 minuto. Contra Chefes, falha causa 8 Dados de Golpe + Força e Atordoado até o próximo turno; sucesso causa metade.', acao: 'Ação Completa' },
      ]
    },
    'Rua': {
      proficiencias: 'Objetos improvisados e brigas coletivas',
      habs: [
        { nome: 'Pegar o que Tiver', nivel: 6, desc: 'Qualquer objeto de até 5 kg ao alcance vira arma. Sacar é ação livre 1 vez por turno. Ataques usam Combate e Dado de Golpe, com dano definido pelo mestre como Impacto, Corte ou Perfurante. No primeiro acerto com o objeto causa +1 Dado de Golpe, concede 1 Embalo extra e quebra o objeto.', acao: 'Passiva' },
        { nome: 'Briga Generalizada', nivel: 9, pe: 8, desc: 'Ação padrão contra até 4 criaturas hostis a 1,5m. Faz 1 ataque desarmado por alvo. Cada acerto causa Dado de Golpe + Força + bônus de Punhos Treinados de dano de Impacto. O alvo faz Constituição contra sua CD; falha fica Desprevenido até sofrer um ataque, sucesso só sofre dano.', acao: 'Ação Padrão' },
        { nome: 'Pancadaria em Grupo', nivel: 13, desc: 'Ao iniciar um Combo com aliados, o alvo fica Desprevenido antes do primeiro ataque, cada participante soma 1 Dado de Golpe ao dano de um ataque do Combo e você ganha 1 Embalo por aliado participante.', acao: 'Passiva' },
        { nome: 'Mesa Virada', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação padrão: exige objeto grande a até 1,5m. Arremessa o objeto em cone de 6m. Reflexo contra sua CD: falha sofre 5 Dados de Golpe + Força de dano de Impacto e fica Caída; sucesso sofre metade e continua em pé. O objeto fica como cobertura parcial até o início do seu próximo turno.', acao: 'Ação Padrão' },
        { nome: 'Briga Total', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa por 3 turnos contra inimigos a até 9m que possam ver você. Vontade contra sua CD: falha fica Provocado e deve atacar você na próxima ação ofensiva ou sofre desvantagem em tudo até o fim do turno; sucesso nada acontece. 1 vez por turno, ataque que erra você acerta outro inimigo a 1,5m dele sem teste e com o mesmo dano. No início de cada turno seu ganha 2 Embalo.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    }
  }
};

HABILIDADES.Apostador = {
  base: [
    { nome: 'Tudo ou Nada', nivel: 1, desc: 'No início do combate ou cena de risco, dê as cartas e forme sua Mão: 3 Cartas (1–4), 4 (5–9), 5 (10–14) ou 6 (15–20). Sorteie o Naipe pelo objeto de aposta: baralho, Uno, moedas ou 1d4 sem objeto. Você pode jogar 1–3 Cartas iguais: Lâmina soma N Dados de Carta ao dano de um acerto; Escudo reduz N × (1 Dado de Carta + 2) antes do resultado de um ataque a até 3m; Truque obriga Vontade contra sua CD e causa desvantagem na próxima rolagem, Dupla perde Reação e Trinca fica Atordoado; Fortuna rerrola até N d20 desta rodada de você ou aliados a até 9m. Trinca compra 1 Carta. Comprar custa Ação Bônus e 1 PE.', acao: 'Livre / Bônus', evo: 'Dado de Carta: 1d4 (1–4), 1d6 (5–9), 1d8 (10–14), 1d10 (15–20).' },
    { nome: 'Mão na Manga', nivel: 1, desc: '1 vez por turno, como Ação Bônus, saque uma adaga, Shuriken, poção, munição ou bomba pequena e use na mesma ação. Arma de arremesso usa Prestidigitação no lugar de Pontaria e causa só os dados da arma, sem bônus de atributo. Consumíveis são usados na hora.', acao: 'Ação Bônus', uso: '1 vez por turno' },
    { nome: 'Aposta Sedutora', nivel: 2, pe: 2, desc: 'Ação Padrão, alcance 12m. Uma criatura que veja você faz Vontade contra sua CD. Falha: no turno dela só pode atacar ou usar habilidades ofensivas contra você, se conseguir alcançá-lo. Duração até o fim do próximo turno dela. Enquanto durar, cada ataque dela contra você que errar compra 1 Carta, máximo 1 por turno dela. Não funciona em criaturas sem mente.', acao: 'Ação Padrão', uso: 'Até o fim do próximo turno' },
    { nome: 'Sorte de Principiante', nivel: 3, pe: 2, desc: 'Reação após ver o dado; 1 vez por turno. Ao tirar 1 natural em um d20 seu, trate como natural 10 e não sofra Desastre. Você compra 1 Carta.', acao: 'Reação', uso: '1 vez por turno' },
    { nome: 'Dobrar a Aposta', nivel: 5, pe: 4, desc: 'Ao acertar um ataque, Ação Livre 1 vez por turno. Depois do dano, role novamente todos os dados de dano da arma e some ao total; bônus fixos não são somados outra vez. Se o segundo total for menor, você sofre a diferença como dano psíquico. Cobrir anula esse dano.', acao: 'Ação Livre', uso: '1 vez por turno' },
    { nome: 'Blefe de Ouro', nivel: 7, pe: 6, desc: 'Ação Padrão, alcance 12m. Uma criatura que entenda você faz salvaguarda de Inteligência contra sua CD. Pode jogar 1 Carta de Truque junto, sem gastar sua jogada do turno, e ela faz o teste com desvantagem. Falha: acredita na mentira e fica Hesitante por 2 turnos, ou 1 minuto fora de combate até ver prova contrária.', acao: 'Ação Padrão', duracao: '2 turnos / 1 minuto' },
    { nome: 'Apostador Nato', nivel: 9, desc: 'Reação 1 vez por Descanso longo. Quando um ataque levaria você a 0 PV, diga 1 ou 2 e role 1d2. Acerto mantém você com 1 PV. Erro sofre o golpe normalmente; Cobrir custa 2 Cartas e permite rolar 1d2 novamente, valendo o novo resultado.', acao: 'Reação', uso: '1 vez por descanso longo' },
    { nome: 'Jackpot', nivel: 12, desc: 'Passiva, 1 vez por turno. Ao tirar 19 ou 20 natural em um ataque ou salvaguarda, recupere 1d6 PE e compre 1 Carta.', acao: 'Passiva', uso: '1 vez por turno' }
  ],
  caminhos: {
    'Roleta Russa': {
      proficiencias: 'Aposta alto, ganha alto e paga o risco',
      habs: [
        { nome: 'Tambor Cheio', nivel: 6, desc: 'Antes de atacar, descarte 1–3 Cartas (4 no nível 13, 5 no nível 17). Se acertar, causa +1d8 por Carta descartada. Risco: margem crítica passa a 1 até o número de Cartas; nessa faixa o ataque erra e você sofre os dados extras como dano balístico. Cobrir descarta 1 Carta adicional e anula o dano, mas não o erro.', acao: 'Ação Livre' },
        { nome: 'Aposta de Sangue', nivel: 9, desc: 'Ação Bônus até o fim do turno. Sacrifique até 20 PV, nunca abaixo de 1 PV. Para cada 5 PV sacrificados, o próximo ataque ganha +1 no acerto e +1d6 de dano. Sacrificar 10 PV ou mais compra 1 Carta. O PV sacrificado ignora resistência.', acao: 'Ação Bônus' },
        { nome: 'Sorte Grande', nivel: 13, desc: 'A margem de crítico das suas armas vira 18–20. Ao causar crítico, 1 vez por turno, compre 1 Carta e faça 1 ataque adicional livre contra alvo ao seu alcance, causando só os dados da arma sem bônus de habilidade.', acao: 'Passiva', uso: '1 vez por turno' },
        { nome: 'All In', nivel: 17, pe: 16, desc: 'Ação Bônus, 1 vez por combate, até o início do próximo turno. Sua CA vira 10, perde todas as reações e neste turno seus ataques têm vantagem e ignoram RD físico. Faça 3 jogadas: Lâmina, Truque e Fortuna com as Cartas disponíveis. Escudo não funciona. Não existe Cobrir.', acao: 'Ação Bônus', uso: '1 vez por combate', duracao: 'Até o próximo turno' },
        { nome: 'Roleta do Destino', nivel: 20, desc: 'Ação Padrão, alcance 18m, 1 vez por Descanso longo. Sem ataque, role 1d6: 1 causa 3d10 psíquico e nada ao alvo; 2–3 causa 6d12; 4–5 causa 8d12 e Vigor contra sua CD para Atordoar até o próximo turno; 6 causa 10d12 e Atordoado sem salvaguarda, recupera 3d10 PV e 20 PE. Dano ignora resistências. Cobrir descarta 1 Carta: se cair 1, role o d6 novamente.', acao: 'Ação Padrão', uso: '1 vez por descanso longo' }
      ]
    },
    'Trapaceiro': {
      proficiencias: 'Carrega o dado, muda o palpite e rouba a sorte',
      habs: [
        { nome: 'Moeda Viciada', nivel: 6, pe: 2, desc: 'Reação antes do resultado de um ataque físico contra você: declare par ou ímpar e compare com o d20 natural. Acerto: o ataque erra e, se o atacante estiver ao seu alcance, você faz contra-ataque com vantagem. Erro (Risco): o ataque acerta automaticamente; Cobrir resolve o ataque normalmente contra sua CA.', acao: 'Reação' },
        { nome: 'Mãos Leves', nivel: 9, pe: 4, desc: 'Ação Bônus, alcance 4,5m. Teste oposto Prestidigitação contra Percepção do alvo. Sucesso: pega 1 item visível não empunhado ou a arma secundária; compra 1 Carta. Falha: nada acontece e o alvo percebe.', acao: 'Ação Bônus', uso: '1 vez por turno' },
        { nome: 'O Azar é Teu', nivel: 13, pe: 6, desc: 'Reação alcance 9m, 1 vez por rodada. Após inimigo acertar você ou aliado ou passar em salvaguarda, obrigue-o a rolar o d20 novamente. Vale o segundo resultado. Se o efeito falhar ou o ataque errar, você compra 1 Carta.', acao: 'Reação', uso: '1 vez por rodada' },
        { nome: 'Roubar a Sorte', nivel: 17, desc: 'Reação alcance 12m, 1 vez por cena. Quando um inimigo visto tirar 19 ou 20 natural, vire o dado em 1 natural e aplique o Desastre −10. Seu próximo ataque neste turno ou no próximo ganha +10 no resultado como natural 20, sem crítico. Complete sua Mão.', acao: 'Reação', uso: '1 vez por cena' },
        { nome: 'A Casa Ganha Sempre', nivel: 20, desc: 'Ação Completa, raio 15m, 3 turnos, 1 vez por Descanso longo. Inimigos na área fazem Vontade contra sua CD. Falha: desvantagem em ataques e salvaguardas pela duração. Sucesso: não sofre. Pagar a banca permite ignorar uma desvantagem por rolada pagando 10 PV ou 10 PE; você recupera 5 PV ou PE, à sua escolha.', acao: 'Ação Completa', uso: '1 vez por descanso longo', duracao: '3 turnos' }
      ]
    },
    'Crupiê': {
      proficiencias: 'Entrega Cartas aos aliados e transforma o grupo em uma mesa',
      habs: [
        { nome: 'Distribuir', nivel: 6, pe: 2, desc: 'Ação Bônus, alcance 6m. Entregue 1 Carta da sua Mão a um aliado. Ele a guarda até o fim do combate e pode jogá-la como ação livre no turno dele ou reação 1 vez por rodada, usando seu Dado de Carta e sua CD. Cada aliado guarda 1 Carta.', acao: 'Ação Bônus' },
        { nome: 'Banca', nivel: 9, pe: 8, desc: 'Ação Padrão, alcance 9m, 1 vez por combate. Sorteie uma Carta para cada aliado sem Carta na área e entregue-a com as regras de Distribuir.', acao: 'Ação Padrão', uso: '1 vez por combate' },
        { nome: 'Cartas Marcadas', nivel: 13, desc: 'Passiva. Cartas distribuídas valem como +1 na jogada (N máximo 3). Ao dar uma Carta, pague 4 PE para escolher o Naipe em vez de sortear.', acao: 'Passiva' },
        { nome: 'Pote Comum', nivel: 17, pe: 16, desc: 'Ação Padrão, raio 12m, 3 turnos, 1 vez por Descanso curto. Você e aliados da área podem fazer cada Carta jogada valer como qualquer Naipe à escolha de quem joga. Cada aliado compra 1 Carta no início do turno dele se não tiver uma.', acao: 'Ação Padrão', uso: '1 vez por descanso curto', duracao: '3 turnos' },
        { nome: 'Mão Perfeita', nivel: 20, desc: 'Ação Completa, raio 12m, 3 turnos, 1 vez por Descanso longo. Você e aliados na área podem jogar 1 Carta por turno como Trinca (N 3), sem gastar Cartas adicionais.', acao: 'Ação Completa', uso: '1 vez por descanso longo', duracao: '3 turnos' }
      ]
    }
  }
};

HABILIDADES.Bruxo = {
  base: [
    { nome: 'Agulha', nivel: 1, pe: 0, uso: 'Ação Padrão', desc: 'Ação Padrão, alcance 12m, 1 criatura. Role 1d20 + Conjurar contra a CA. Acerto: 1 Dado de Praga + Sabedoria de dano perfurante e a agulha volta com 1 Vestígio. Erro: nada acontece. À mão, como ação de Movimento a 1,5m: role Prestidigitação contra a Percepção; sucesso pega o Vestígio sem ser notado e falha deixa o alvo perceber.', acao: 'Ação Padrão' },
    { nome: 'Boneco', nivel: 1, pe: 1, uso: 'Amarrar: ação livre, 1 vez por turno', desc: 'Amarrar custa 1 PE e 1 Vestígio: a criatura fica Amarrada até o fim da cena. Ela sente um calafrio, mas não sabe quem fez. Os efeitos alcançam 36m sem precisar ver o alvo. Boneco: CA 12, PV 10 + seu nível; é destruído por dano e o laço acaba se você ficar Inconsciente. Limites: 1 Boneco nos níveis 1–4, 2 nos níveis 5–11 e 3 a partir do nível 12; ao passar do limite, o laço mais antigo se desfaz. Espetar é uma ação bônus que custa o Custo de Praga: a Amarrada faz Vontade; falha sofre 1 Dado de Praga necrótico, sucesso sofre metade.', acao: 'Livre / Bônus' },
    { nome: 'Amarrações', nivel: 2, peEscalaPraga: true, uso: 'No lugar do Espetar', desc: 'Ação Bônus, custo da Praga, 1 Amarrada. A criatura faz Vontade; sucesso nada acontece. Falha, escolha: Pernas — deslocamento pela metade; Olhos — desvantagem no próximo teste de ataque; ou Braços — não pode usar Reação. O efeito dura até o início do seu próximo turno.', acao: 'Ação Bônus' },
    { nome: 'Figa de Revide', nivel: 3, peEscalaPraga: true, uso: 'Reação', desc: 'Ação de Reação quando você ou um aliado a até 9m sofrer dano de uma criatura Amarrada. Reduza o dano em 1 Dado de Praga + Sabedoria, sem teste.', acao: 'Reação' },
    { nome: 'Costura', nivel: 5, pe: 4, uso: '1 Costura por vez', desc: 'Ação Bônus, 4 PE. Requer 2 criaturas Amarradas. Costura seus dois Bonecos até o fim do combate ou de um dos laços. Quando uma sofrer dano de Espetar ou Alfinete Cravado, a outra sofre metade, sem salvaguarda. O dano repetido não volta para a primeira.', acao: 'Ação Bônus' },
    { nome: 'Passar Adiante', nivel: 7, pe: 6, uso: 'Ação Padrão', desc: 'Ação Padrão, 6 PE, você ou aliado tocado e 1 Amarrada a até 36m. Escolha Sangrando, Envenenado, Cegueira, Surdez, Enfraquecido ou Amedrontado. A condição sai do aliado. A Amarrada faz Vontade; falha recebe a condição por 3 turnos a partir do zero, sucesso perde o mal no caminho.', acao: 'Ação Padrão' },
    { nome: 'Praga', nivel: 9, pe: 8, uso: '1 vez por combate em cada criatura', desc: 'Ação Padrão, 8 PE. A Amarrada faz Vontade. Falha: escolha Azar (-2 em ataques e salvaguardas), Míngua (não recupera PV e fica Enfraquecido) ou Febre (1 Dado de Praga no início de cada turno dela). A Praga dura 3 turnos e ela pode repetir a salvaguarda no fim de cada turno para encerrá-la. Sucesso: sofre 1 Dado de Praga necrótico e nenhuma Praga.', acao: 'Ação Padrão' },
    { nome: 'Roda de Agulhas', nivel: 12, pe: 10, uso: '1 vez por descanso curto', desc: 'Ação Padrão, 10 PE, todas as Amarradas a até 36m fazem Vontade. Falha: 6d6 necrótico e 1 Amarração à sua escolha. Sucesso: metade do dano e nenhuma Amarração.', acao: 'Ação Padrão' }
  ],
  caminhos: {
    'Agulha': {
      proficiencias: 'Dano direto, feridas persistentes e destruição de Bonecos',
      habs: [
        { nome: 'Ponto Certeiro', nivel: 6, desc: 'Passiva. 1 vez por turno, quando a Agulha acertar uma Amarrada, cause +1 Dado de Praga.', acao: 'Passiva' },
        { nome: 'Alfinete Cravado', nivel: 9, pe: 8, uso: 'Ação livre', desc: 'Ação Livre, 8 PE, quando uma criatura falhar contra seu Espetar. No início dos próximos 3 turnos dela, ela sofre 1 Dado de Praga. Pode gastar a ação Padrão para arrancar o alfinete sem teste. Máximo de 1 por criatura.', acao: 'Ação Livre' },
        { nome: 'Cera Quente', nivel: 13, pe: 12, desc: 'Ação Padrão, 12 PE. Derreta o Boneco e o laço acaba. O alvo faz Vontade; falha sofre 10d6 queimante e fica Caído, sucesso sofre metade e não cai.', acao: 'Ação Padrão' },
        { nome: 'Ferida que Não Fecha', nivel: 17, desc: 'Passiva. O dano de Espetar, Alfinete Cravado e Cera Quente ignora Resistência e RD. Quem o sofre não recupera PV até o início do seu próximo turno.', acao: 'Passiva' },
        { nome: 'Último Alfinete', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação Completa, uma Amarrada faz Vontade. Falha: 12d10 necrótico; sucesso: metade. O Boneco se desfaz.', acao: 'Ação Completa' }
      ]
    },
    'Nó': {
      proficiencias: 'Controle de movimento, ataques e ações das criaturas Amarradas',
      habs: [
        { nome: 'Nó Cego', nivel: 6, pe: 2, desc: 'Ao Espetar, pague +2 PE para aplicar também 1 Amarração. É uma salvaguarda só: falhando, dano e Amarração; passando, metade do dano e nada mais.', acao: 'Passiva' },
        { nome: 'Marionete', nivel: 9, pe: 8, uso: 'No lugar do Espetar', desc: 'Ação Bônus, 8 PE. A Amarrada faz Vontade. Falha: você a move até seu próprio deslocamento para onde quiser, sem colocá-la diretamente em queda ou fogo; isso provoca ataques de oportunidade. Sucesso: nada acontece.', acao: 'Ação Bônus' },
        { nome: 'Braço Alheio', nivel: 13, pe: 12, desc: 'Reação, 12 PE, quando uma Amarrada declarar um ataque, antes do resultado. Ela faz Vontade; falha, você escolhe outro alvo dentro do alcance dela que não seja ela mesma; sucesso, o ataque segue normal.', acao: 'Reação' },
        { nome: 'Nó na Garganta', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação Padrão, 16 PE. A Amarrada faz Vontade; falha fica Atordoada até o fim do próximo turno dela, sucesso perde a Reação até o seu próximo turno. Se o ND dela for maior que seu nível menos 2, ela rola com vantagem.', acao: 'Ação Padrão' },
        { nome: 'Teatro de Fios', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação Completa, 0 PE, dura 3 turnos. No início de cada turno, cada Amarrada a até 36m faz Vontade. Falha: você decide o movimento e o alvo da ação Padrão dela sem mandá-la se ferir. Sucesso: ela age normalmente naquele turno.', acao: 'Ação Completa' }
      ]
    },
    'Patuá': {
      proficiencias: 'Bonecos de guarda, recuperação e proteção para aliados',
      habs: [
        { nome: 'Boneco de Guarda', nivel: 6, pe: 0, uso: 'Sem contar no limite', desc: 'Passiva. Faça o Boneco de um aliado que entregue um Vestígio por vontade própria, sem PE e sem contar no limite. Protege 1 aliado, 2 a partir do nível 13. Com ação bônus e Custo de Praga, remende um protegido a até 36m: recupera 1 Dado de Praga + Sabedoria PV, 1 vez por rodada em cada aliado.', acao: 'Ação Bônus' },
        { nome: 'Toma que é Teu', nivel: 9, pe: 8, desc: 'Reação, 8 PE, quando um protegido sofrer dano. Uma Amarrada a até 36m faz Vontade; falha, o aliado sofre metade e a outra metade vai para ela, sucesso, o aliado reduz o dano em 1 Dado de Praga e ela não sofre nada.', acao: 'Reação' },
        { nome: 'Defumação', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação Padrão, 12 PE. Você e aliados a até 9m recuperam 3d8 + Sabedoria PV, perdem 1 condição leve (Cegueira, Surdez, Enfraquecido ou Desprevenido) e ganham +1 nas salvaguardas por 4 turnos.', acao: 'Ação Padrão' },
        { nome: 'Corpo Fechado', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação Bônus, 16 PE, dura 4 turnos. Os 2 próximos ataques que acertarem um protegido vão para o Boneco: nenhum dano nem efeito. Não vale contra efeitos em área.', acao: 'Ação Bônus' },
        { nome: 'Mal Nenhum', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação Completa, 0 PE, dura 3 turnos. Você e aliados a até 36m ganham RD 8 a todo dano. Na primeira vez que cada um cairia a 0 PV, fica com 1 PV.', acao: 'Ação Completa' }
      ]
    }
  }
};

HABILIDADES.Ladino = {
  base: [
    { nome: 'Golpe Furtivo', nivel: 1, desc: 'Ao acertar ataque com arma Leve, de disparo ou arremesso contra criatura em Abertura, causa +1 Dado de Brecha do mesmo tipo da arma. Vale 1 vez por turno, inclusive contra-ataques. Em crítico, os dados contam como dados de dano da arma.', acao: 'Passiva', evo: 'O Dado de Brecha escala: 1d6 (1–4), 2d6 (5–8), 3d6 (9–12), 4d6 (13–16) e 5d6 (17–20).' },
    { nome: 'Brechas', nivel: 1, desc: 'Máximo de 1 + Bônus de Classe: 3 Brechas (1–4), 4 (5–9), 5 (10–14) ou 6 (15–20). Começa com 1 Brecha; com 2 se começou escondido. Ganha 1 por Golpe Furtivo, Manobra vencida ou Esquivar superior em 5+. Ganha no máximo 2 por rodada. Depois de acertar, pode pagar Brechas livremente para aplicar um Golpe Sujo.', acao: 'Passiva' },
    { nome: 'Estocada Funda', nivel: 1, desc: 'Golpe Sujo: 2 Brechas. Após acertar, causa +1 Dado de Brecha de dano.', acao: 'Ação Livre' },
    { nome: 'Areia nos Olhos', nivel: 1, desc: 'Golpe Sujo: 1 Brecha. Reflexo contra sua CD; falha deixa Cego até o fim do próximo turno do alvo.', acao: 'Ação Livre' },
    { nome: 'Rasteira', nivel: 3, desc: 'Golpe Sujo: 1 Brecha. Reflexo contra sua CD; falha deixa Caído.', acao: 'Ação Livre' },
    { nome: 'Cortar Tendão', nivel: 3, desc: 'Golpe Sujo: 1 Brecha. Vigor contra sua CD; falha reduz deslocamento pela metade e impede Disparada até o fim do próximo turno do alvo.', acao: 'Ação Livre' },
    { nome: 'Ofício de Ladrão', nivel: 2, desc: 'Com Ferramentas de Gazua, testa Prestidigitação para abrir fechaduras ou desarmar armadilhas: simples CD12, comum CD15, bom CD18, mestre ou mágico CD21. Fora de combate leva 1 minuto; em combate usa ação padrão. Sem ferramentas, testa com desvantagem.', acao: 'Passiva', evo: 'Planejar o Golpe, ação de Interlúdio: Investigação ou Percepção contra CD 10 + ND. No sucesso começa o primeiro combate com +1 Brecha e +2 em Iniciativa; em falha o mestre revela o que deixou escapar.' },
    { nome: 'Ação Ladina', nivel: 3, desc: 'Pode usar Recuar, Disparada, Esconder-se ou Sacar/Esconder como ação bônus sem PE. Esconder-se exige cobertura ou penumbra.', acao: 'Ação Bônus' },
    { nome: 'Truques de Rua', nivel: 5, desc: '1 vez por turno, usa Desarmar, Derrubar, Golpe de Distração ou Tropeçar como ação bônus. No lugar do teste normal, usa Reflexo, Acrobacia ou Furtividade contra a defesa da manobra. Vencer dá 1 Brecha.', acao: 'Ação Bônus' },
    { nome: 'Ponto Fraco', nivel: 5, desc: 'Golpe Sujo: 2 Brechas. O alvo perde 2 de CA e 2 de RD físico até o início do seu próximo turno.', acao: 'Ação Livre' },
    { nome: 'Escapar por Pouco', nivel: 7, desc: 'Em área com Reflexo para dano, passar evita todo dano e falhar causa metade. Recebe +2 em Esquivar. Superar um ataque em 5+ ao Esquivar concede 1 Brecha.', acao: 'Passiva' },
    { nome: 'Lâmina Envenenada', nivel: 7, desc: 'Golpe Sujo: 2 Brechas. Vigor contra sua CD. Falha deixa Envenenado por 3 turnos (1d6, 1d6+2, 1d6+4); sucesso causa só 1d6 de veneno.', acao: 'Ação Livre' },
    { nome: 'Golpe de Mestre', nivel: 9, pe: 8, uso: '1 vez por combate', desc: 'Ação padrão: ataque com vantagem contra criatura em Abertura. Se acertar, causa +1 Dado de Brecha além do Golpe Furtivo e permite até 2 Golpes Sujos diferentes pagando seus custos. Ambos recebem +2 na CD.', acao: 'Ação Padrão' },
    { nome: 'Pancada na Nuca', nivel: 9, desc: 'Golpe Sujo: 3 Brechas. Vigor contra sua CD. Falha deixa Atordoado até o fim do próximo turno; sucesso perde a Reação. Uso máximo de 1 atordoamento desse efeito por alvo por combate. Alvos acima de nível-2 têm vantagem.', acao: 'Ação Livre' },
    { nome: 'Bomba de Fumaça', nivel: 12, pe: 10, uso: '1 vez por descanso curto', desc: 'Ação bônus, alcance 9m, esfera de 4,5m por 3 turnos. Você e até 3 aliados escolhidos enxergam normalmente. Outras criaturas que entrarem ou começarem o turno nela fazem Reflexo contra sua CD: falha fica Cega até o fim do turno e sucesso sofre desvantagem em ataques até o fim do turno.', acao: 'Ação Bônus' },
  ],
  caminhos: {
    'Sicário': {
      proficiencias: 'Contrato marcado; ataques cada vez mais letais contra o alvo',
      habs: [
        { nome: 'Contrato', nivel: 6, pe: 2, desc: 'Ação bônus, 18m, marca 1 criatura que você veja até o fim da cena. Você sabe direção e distância mesmo atrás de paredes. 1 vez por rodada, o primeiro ataque contra o Contrato conta como Abertura. Se ele cair, marca outro livremente uma vez por combate.', acao: 'Ação Bônus' },
        { nome: 'Primeiro Sangue', nivel: 9, desc: 'Se acertar o Contrato antes dele agir no combate, o Golpe Furtivo usa dano máximo nos dados e concede 2 Brechas com esse acerto.', acao: 'Passiva' },
        { nome: 'Sangria', nivel: 13, desc: 'Ao causar Golpe Furtivo no Contrato, ele faz Vigor contra sua CD. Na falha fica Sangrando por 2 turnos e sofre 2d6 no início de cada turno; na sucesso nada ocorre.', acao: 'Passiva' },
        { nome: 'Ponto Final', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação padrão contra o Contrato com menos da metade dos PV. Ataque com vantagem. Na falha da Vigor do alvo ele cai a 0 PV; no sucesso sofre 8d6 do tipo da arma. Chefes com ND maior que seu nível-2 sofrem 12d6 sem chance de cair imediatamente.', acao: 'Ação Padrão' },
        { nome: 'Contrato Selado', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa por 3 turnos: todos os ataques contra o Contrato contam como Abertura, margem crítica aumenta em 2, ataques ignoram RD e Golpes Sujos custam 1 Brecha a menos (mínimo 0). Se ele cair a 0 PV, recebe 20 PV temporários e volta ao máximo de Brechas.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    },
    'Gatuno': {
      proficiencias: 'Surrupia itens, usa equipamento alheio e rouba recursos',
      habs: [
        { nome: 'Dedos Leves', nivel: 6, desc: '1 vez por turno ao acertar ataque armado, tenta Surrupiar sem ação: 1d20 + Prestidigitação contra 1d20 + Percepção. Sucesso pega um objeto pequeno e visível e concede 1 Brecha. Máximo de 3 furtos por combate.', acao: 'Passiva' },
        { nome: 'Arsenal Alheio', nivel: 9, desc: 'Itens surrupiados podem ser usados como ação livre: poção em si ou aliado, granada no dono, pergaminho, munição ou veneno na arma. Dano ou cura soma +1 Dado de Brecha. O que não usar fica com você.', acao: 'Passiva' },
        { nome: 'Tudo Tem Dono', nivel: 13, pe: 12, uso: '1 vez por descanso curto', desc: 'Ação padrão, 6m: Prestidigitação contra Percepção de uma criatura com acessório mágico visível. Sucesso pega 1 acessório até Super raro, nunca Relíquia/Tesouro; funciona para você até o fim do combate. Falha deixa o alvo perceber e você Desprevenido até seu próximo turno. ND alto dá vantagem ao alvo no teste.', acao: 'Ação Padrão' },
        { nome: 'Assalto Relâmpago', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação padrão: corre em linha reta até o dobro do deslocamento, atravessando até 4 inimigos sem ataques de oportunidade. Faz um ataque por inimigo: acerto causa dano normal +1 Dado de Brecha sem exigir Abertura e tenta Dedos Leves; cada inimigo atingido dá 1 Brecha até 3, ignorando o teto de 2 por rodada.', acao: 'Ação Padrão' },
        { nome: 'Roubo do Século', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa, 9m: Prestidigitação contra Percepção. Sucesso escolhe Equipamento (acessório ou arma mágica por 1 hora, nunca Relíquia/Tesouro), Energia (tira 5×Bônus de Classe em PE e ganha até seu máximo) ou Bênção (pega efeito positivo ativo pelo tempo restante). Falha deixa você Desprevenido até o fim do próximo turno.', acao: 'Ação Completa' },
      ]
    },
    'Malandro': {
      proficiencias: 'Esquiva, movimento e contra-golpes sem armadura pesada',
      habs: [
        { nome: 'Ginga', nivel: 6, desc: 'Sem armadura média/pesada nem escudo, recebe +2 de CA. Ao vencer Esquivar contra um ataque, move-se até 3m sem provocar ataque de oportunidade como parte da reação.', acao: 'Passiva' },
        { nome: 'Contra-golpe de Rua', nivel: 9, pe: 2, uso: '1 vez por rodada', desc: 'Reação declarada antes do resultado: se ataque corpo a corpo contra você errar, contra-ataca com Destreza sem exigir +1 em Combate. O atacante desequilibrado conta como Abertura. Errar por 5+ deixa o inimigo Desprevenido até o início do próximo turno dele.', acao: 'Reação' },
        { nome: 'Corpo de Borracha', nivel: 13, uso: '1 vez por rodada', desc: 'Reação antes do resultado de um ataque contra você. Se acertar, paga 2 Brechas, recebe metade do dano e move-se até 3m sem provocar. Se errar, não gasta nada.', acao: 'Reação' },
        { nome: 'Roda Viva', nivel: 17, pe: 16, uso: '1 vez por descanso curto', desc: 'Ação padrão contra até 4 inimigos a 1,5m. Faz 1 ataque contra cada; acertos causam dano normal +1 Dado de Brecha sem exigir Abertura. Cada alvo faz Reflexo contra sua CD e cai Caído na falha.', acao: 'Ação Padrão' },
        { nome: 'Rei da Malandragem', nivel: 20, uso: '1 vez por descanso longo', desc: 'Ação completa por 3 turnos: ataques contra você têm desvantagem, Esquivar tem vantagem e deslocamento sobe em 6m. Contra-golpe de Rua fica sem custo PE e sem limite por rodada. Cada inimigo que errar você concede 1 Brecha, ignorando o teto de 2 por rodada.', acao: 'Ação Completa', duracao: '3 turnos' },
      ]
    }
  }
};

// ===== TRUQUES =====
const TRUQUES = {
  Feiticeiro: [
    { nome: 'Faísca Inata', desc: 'Ação Padrão, 1 PE, alcance 12m. Ataque mágico 1d20 + Vontade contra a CA; acerto causa 1 Dado de Surto + bônus de Carisma do tipo ligado à Afinidade. Não acende Pontos.' }
  ],
  Obscuro: [
    { nome: 'Sussuro na parede', desc: 'Esconde uma mensagem na sombra de uma superfície. Qualquer criatura que tocar essa sombra pode ouvir a mensagem.' },
    { nome: 'Olhar pela Sombra', desc: 'Observa através da sombra de um objeto ou criatura dentro do alcance, desde que exista sombra contínua entre você e ela.' },
    { nome: 'Passagem', desc: 'Abre uma porta moldável de até 50cm de diâmetro em sua sombra. Coloca objetos e itens em uma caixa com limite de 2 + Sabedoria em metros cúbicos.' },
    { nome: 'Sussurro Umbral', desc: 'Sussurra através da sombra de aliado disposto a até 30m cuja sombra já tenha sido vista. Só vocês dois ouvem e não pode ser interceptado por meios não-mágicos.' },
    { nome: 'Véu de Escuridão', desc: 'Como ação bônus, apaga ou escurece uma pequena fonte de luz não-mágica a até 9m, ou reduz pela metade a intensidade de uma fonte maior por 1 minuto.' },
    { nome: 'Ecoar nas Sombras', desc: 'Em escuridão total, percebe vibração e movimento como se enxergasse criaturas se movendo a até 4,5m, ignorando a necessidade de visão.' },
  ]
};

const TALENTOS_GERAIS = [
  { nome: 'Alerta', desc: 'Vantagem em testes de Iniciativa e não provoca ataques de oportunidade.' },
  { nome: 'Casca Grossa', desc: 'Ao escolher, recebe aumento de PV igual a 2 × seu nível. Recebe redução a dano físico (Corte, Perfuração e Impacto) igual ao bônus de Vigor.' },
  { nome: 'Combatente Letal', desc: 'Escolha um tipo de arma (corpo a corpo, à distância ou de fogo). Recebe +2 em testes de ataque e rolagens de dano com o tipo escolhido.' },
  { nome: 'Confronto em Duelo', desc: 'Após atingir o mesmo alvo duas vezes com ataques corpo a corpo, recebe +2 em testes de ataque contra esse alvo até trocar de alvo ou ele morrer.', evo: 'Além do efeito básico, recebe +3 em rolagens de dano contra o alvo específico.', evoNivel: 10 },
  { nome: 'Corredor Resiliente', desc: '+3m em seu deslocamento e +1 em CA contra ataques de oportunidade.', evo: 'Bônus aumenta para +6m de deslocamento e +2 em CA contra ataques de oportunidade.', evoNivel: 10 },
  { nome: 'Desempenho Ligeiro', desc: 'Você recebe uma ação de movimento adicional por turno.' },
  { nome: 'Empunhadura Dupla', desc: 'Se tiver duas armas corpo a corpo de uma mão, e pelo menos uma for leve, pode atacar com ambas gastando a mesma ação.' },
  { nome: 'Foco Arcano', desc: 'Escolha uma linha de magia entre Elemental, Orgânica ou Mística. A CD das magias dessa linha aumenta em +1 e o custo em Mana diminui em 1, mínimo 1. Substitui Empunhadura Pesada.' },
  { nome: 'Energético', desc: 'Ao escolher, ganha PE igual a 2 × seu nível. A cada nível seguinte, recebe +2 PE adicionais no total.' },
  { nome: 'Fugitivo Esperto', desc: 'Ao sofrer ataque que reduza sua vida a menos da metade, gaste sua Reação para mover até 4,5m sem provocar ataques de oportunidade e fazer teste de Furtividade instantâneo para se esconder.' },
  { nome: 'Nova Tentativa', desc: 'Sempre que tirar 1 em um teste, pode gastar 2 PE para refazer o teste. Deve aceitar o novo resultado.' },
  { nome: 'Reação Adicional', desc: 'Você recebe uma reação especial por turno.' },
  { nome: 'Versatilidade de Atributo', desc: 'Escolha um atributo entre Carisma, Inteligência ou Sabedoria. Sempre que fizer um teste com esse atributo como base, pode gastar 2 PE para receber +1d4 no resultado.' },
];

// ===== TALENTOS =====
const TALENTOS = {
  Bruxo: [
    { nome: 'Bolso de Retalhos', desc: 'Você carrega até 10 Vestígios.' },
    { nome: 'Agulha Comprida', desc: 'O alcance da Agulha sobe para 18m.' },
    { nome: 'Ponto Firme', desc: 'O primeiro Amarrar de cada combate não custa PE.' },
    { nome: 'Boneco Remendado', desc: 'Seus Bonecos ganham +3 de CA e +10 PV.' },
    { nome: 'Dedos de Costureira', desc: 'Colher à mão vira ação bônus e recebe +3 no teste de Prestidigitação.' },
    { nome: 'Olho Gordo', desc: 'Ao Amarrar, o mestre revela as resistências e a pior salvaguarda da criatura.' },
    { nome: 'Mais um na Prateleira', desc: 'Seu limite de Bonecos aumenta em 1.' },
    { nome: 'Praga que Pega', desc: '1 vez por combate, quando um alvo passar numa salvaguarda contra seu Boneco, ele rola de novo e fica com o segundo resultado.' }
  ],
  Apostador: [
    { nome: 'Baralho Fundo', desc: 'Sua Mão passa a ter +1 Carta.' },
    { nome: 'Contar Cartas', desc: 'No início de cada combate, compre 1 Carta extra, mesmo acima do máximo. O excesso some no fim do combate.' },
    { nome: 'Carta Curinga', desc: '1 vez por combate, jogue 1 Carta como se fosse do Naipe que quiser.' },
    { nome: 'Mão Quente', desc: 'Quando acertar um ataque feito com Apostar, seu próximo ataque no mesmo turno ganha +2 no acerto.' },
    { nome: 'Cara de Pôquer', desc: '+2 em Enganação e Intuição. Testes de Intuição feitos contra você têm desvantagem.' },
    { nome: 'Dados Carregados', desc: '1 vez por turno, ao rolar o dano de um acerto, troque um dado que tirou 1 ou 2 por um 3.' },
    { nome: 'Blefe Duplo', desc: 'Blefe de Ouro afeta até 2 alvos; cada um faz sua própria salvaguarda.' },
    { nome: 'Fôlego de Jogador', desc: '1 vez por Descanso curto, como ação bônus e descartando 2 Cartas, recupere 1d8 + seu bônus de Intuição em PV.' }
  ],
  Feiticeiro: [
    { nome: 'Ponto de Partida', desc: 'No início de cada combate, começa com 2 Pontos acesos: o da Afinidade e outro à sua escolha.' },
    { nome: 'Faísca Afiada', desc: 'A Faísca Inata usa o Dado de Surto do nível seguinte e seu alcance sobe para 18m.' },
    { nome: 'Inflexão Barata', desc: 'Inflexão custa 1 PE. Uma vez por combate, pode usá-la duas vezes no mesmo turno.' },
    { nome: 'Magia Reserva', desc: 'Conhece +1 magia de Volume até seu máximo menos 1, mínimo 1.' },
    { nome: 'Sangue Quente', desc: 'Esgotar a Fonte troca 3 PV por 2 PE, em vez de 2 PV por 1 PE, e o limite sobe de metade para dois terços do custo.' },
    { nome: 'Contra-Surto', desc: 'Escoar devolve 2 PE por Ponto gasto.' },
    { nome: 'Convergência Firme', desc: 'A CD da salvaguarda da Convergência sobe em 2 e seu raio aumenta em 1,5m.' },
    { nome: 'Fusão Veloz', desc: 'Fusão Instintiva não custa os 2 PE extras e a soma dos Volumes pode passar 1 ponto além do limite.' },
    { nome: 'Casca de Cinzas', desc: 'Restrito ao Cataclismo: o dano do Retorno é reduzido pela metade, arredondado para baixo.' },
    { nome: 'Maré Funda', desc: 'Restrito à Maré: o modo Maré concede 3 Dados de Surto em PV temporários, em vez de 2.' },
    { nome: 'Passo Longo', desc: 'Restrito à Distorção: Passo Dobrado teleporta até 9m e pode levar 1 aliado adjacente.' }
  ],
  Paladino: [
    { nome: 'Voto Firme', desc: 'O primeiro Voto de cada cena não custa PE.' },
    { nome: 'Perdão', desc: '1 vez por descanso curto, ao quebrar ou abandonar um Voto, evita a Quebra: perde só a Graça, sem dano ou perda de Reação.' },
    { nome: 'Mãos Longas', desc: 'Mãos Consagradas passa a ter alcance de 6m.' },
    { nome: 'Castigo Pesado', desc: 'Castigo Sagrado causa +3 de dano radiante fixo.' },
    { nome: 'Aura Ampla', desc: 'O raio da Aura de Devoção aumenta em 3m.' },
    { nome: 'Colheita Farta', desc: 'O Cumprido de qualquer Voto soma +1 Dado de Voto ao efeito.' },
    { nome: 'Fé Ampla', desc: 'Aprende 1 magia adicional de Magia Sagrada, até o volume máximo que já pode aprender.' },
    { nome: 'Palavra Empenhada', desc: 'Enquanto tiver Voto ativo, recebe +3 em Persuasão e Intimidação.' },
  ],
  Monge: [
    { nome: 'Fôlego Fundo', desc: 'Sua Inércia máxima sobe em 1 e você começa cada combate com 2 Inércia.' },
    { nome: 'Desvio Curto', desc: 'Quando Esquivar dá certo, pode mover 1,5m sem provocar ataques de oportunidade, 1 vez por rodada.' },
    { nome: 'Punho Afiado', desc: 'Ataques desarmados ganham +1 de dano. Soma-se ao bônus de Corpo Disciplinado.' },
    { nome: 'Palma Dupla', desc: 'Descarga pode ser usada em 2 golpes por turno; o limite de Inércia por golpe continua valendo.' },
    { nome: 'Respiro Interior', desc: '1 vez por descanso curto, ao Respirar, recupera 1d6 + o bônus de Constituição em PV.' },
    { nome: 'Calma Absoluta', desc: 'Recebe +2 em salvaguardas de Vontade e vantagem contra a Manobra Provocar.' },
    { nome: 'Dar Cera, Tirar Cera', desc: 'Quando Esquivar dá certo, seu próximo Bloquear até o fim da rodada ganha +2. Quando Bloquear dá certo, seu próximo Esquivar até o fim da rodada ganha +2.' },
    { nome: 'Ponto Fraco', desc: 'Restrito aos Pontos Vitais: a CD deles e do Nó Nervoso sobe em 2.' },
    { nome: 'Segunda Lição', desc: 'Restrito ao Mestre: mantém até 3 Lições ao mesmo tempo.' },
  ],
  Lutador: [
    { nome: 'Cabeça Dura', desc: 'Vantagem em salvaguardas contra Atordoado e Dano Brutal. Quando sofre Acerto Crítico, ganha 2 Embalo.' },
    { nome: 'Fôlego de Ferro', desc: 'Segundo Fôlego pode ser usado 2 vezes por descanso curto e cura +1 Dado de Golpe.' },
    { nome: 'Repertório Extra', desc: 'Aprende 1 Golpe adicional. Pode ser escolhido 2 vezes.' },
    { nome: 'Aquecimento', desc: 'Começa cada combate com +1 Embalo e seu máximo de Embalo sobe em 1.' },
    { nome: 'Dupla de Ringue', desc: 'Ao iniciar um Combo com um aliado, vocês ganham +2 no ataque do Combo e você ganha 1 Embalo.' },
    { nome: 'Pé no Chão', desc: 'Vantagem em testes e salvaguardas contra empurrar, derrubar ou agarrar. Levantar do chão não gasta ação de movimento.' },
    { nome: 'Calos nos Nós', desc: 'Ataques desarmados causam +1 de dano; soma-se ao bônus de Punhos Treinados.' },
    { nome: 'Treino Pesado', desc: 'Sparring ensina 2 Golpes temporários, em vez de 1.' },
  ],
  Ladino: [
    { nome: 'Corte Preciso', desc: 'Se o ataque superar a CA em 5 ou mais, causa +1d6 de dano, 1 vez por turno.' },
    { nome: 'Golpe Calculado', desc: 'Se passou o turno anterior inteiro sem atacar, seu primeiro ataque no turno seguinte tem vantagem.', evo: 'Evolução: o ataque também concede 1 Brecha.', evoNivel: 10 },
    { nome: 'Predador Noturno', desc: 'Em penumbra ou escuridão recebe +2 em testes de Furtividade.' },
    { nome: 'Lâmina Sorrateira', desc: 'Contra criatura que ainda não notou você, o primeiro ataque recebe +2 no acerto e +1d6 de dano, 1 vez por combate.' },
    { nome: 'Crítico Aperfeiçoado', desc: 'A margem crítica das armas Leves e à distância sobe em 1, de 19–20 para 18–20.', evo: 'O bônus sobe para +2 contra alvos em Abertura.', evoNivel: 10 },
    { nome: 'Reflexo Assassino', desc: 'Recebe +2 em Iniciativa e começa todo combate com +1 Brecha.' },
    { nome: 'Sangramento Profundo', desc: 'Ao acertar crítico, o alvo sofre 1d6 de sangramento por 2 turnos.', evo: 'O dano sobe para 2d6 por turno.', evoNivel: 10 },
    { nome: 'Emboscada Mortal', desc: 'Se agir antes de um inimigo na primeira rodada, seu primeiro ataque causa +1d6 de dano, 1 vez por combate.' },
    { nome: 'Faro de Brecha', desc: 'Seu máximo de Brechas aumenta em 1.' },
    { nome: 'Pé na Porta', desc: 'Recebe +2 em testes de Manobra de Combate.' },
    { nome: 'Veneno de Estimação', desc: 'A Lâmina Envenenada dura 4 turnos, aumentando o dano médio total para 26.' },
    { nome: 'Mestre de Gazua', desc: 'As CDs da Gazua caem em 3 e o tempo gasto cai pela metade.' },
    { nome: 'Plano B', desc: 'Planejar o Golpe concede +2 Brechas em vez de +1 e +3 em Iniciativa em vez de +2.' },
    { nome: 'Mãos de Seda', desc: 'Recebe +2 em Prestidigitação. 1 vez por turno usa Furtar ou Plantar e Sacar ou Esconder como ação livre.' },
  ],
  Clérigo: [
    { nome: 'Fé Dobrada', desc: 'Você mantém +1 Prece ativa ao mesmo tempo.' },
    { nome: 'Prece Antecipada', desc: 'A primeira Prece que você rezar em cada combate não custa PE.' },
    { nome: 'Voz Distante', desc: 'Palavra Restauradora passa a ter alcance de 18m e soma seu Bônus de Classe à cura.' },
    { nome: 'Luz Marcante', desc: 'Quando Centelha Sagrada acertar, o alvo fica marcado: o próximo ataque de um aliado contra ele ganha +1 no acerto até o início do seu próximo turno.' },
    { nome: 'Banimento Firme', desc: 'Repelir Profano ganha +2 na CD e seu Amedrontado dura +1 turno.' },
    { nome: 'Bênção Numerosa', desc: 'Bênção afeta +2 criaturas.' },
    { nome: 'Santuário Duradouro', desc: 'Santuário dura 3 turnos, em vez de 2.' },
    { nome: 'Amparo Precoce', desc: 'A Prece de Amparo dispara quando a criatura fica com menos de 3/4 dos PV máximos, em vez de menos da metade.' },
  ],
  Bárbaro: [
    { nome: 'Pavio Longo', desc: 'O Pavio acende até 3 Brasa, em vez de 2.' },
    { nome: 'Dor que Alimenta', desc: 'A Dor rende até 3 Brasa por rodada, em vez de 2.' },
    { nome: 'Cicatriz Funda', desc: 'As Cicatrizes guardam até 5 tipos de dano por cena e sua RD aumenta em +1.' },
    { nome: 'Fôlego de Fornalha', desc: 'Cauterizar cura +1 Dado de Fúria e pode ser usado até 2 vezes por rodada.' },
    { nome: 'Rugido Longo', desc: 'Brado de Guerra pode ser usado 2 vezes por combate e seu alcance aumenta em +3m.' },
    { nome: 'Arremesso Furioso', desc: 'A Faísca, a Chama e a Dor Devolvida também valem para ataques de arremesso, e a distância de arremesso aumenta em +3m.' },
    { nome: 'Passo de Brasa', desc: 'Uma vez por turno, ao gastar Brasa numa Dor Devolvida, você se move até 3m sem provocar ataques de oportunidade.' },
    { nome: 'Ombro Pesado', desc: 'Ao acertar um ataque corpo a corpo, você pode gastar 1 Brasa para fazer a manobra Derrubar ou Empurrar contra o alvo sem gastar ação, usando o teste normal da manobra.' },
  ],
  Artífice: [
    { nome: 'Mecânica Reforçada', desc: 'Seu Aparato recebe +2 PV por nível e não pode ser desmontado por um único acerto até gastar uma Reação.' },
    { nome: 'Núcleo Reservado', desc: 'Ao terminar um descanso curto, escolha 1 Núcleo que não esteja Esgotado; ele pode ser usado uma vez sem ficar Quente.' },
    { nome: 'Calibração Dupla', desc: 'Calibrar concede 2 Encaixes extras até o próximo Interlúdio, em vez de 1.' },
    { nome: 'Gatilho Seguro', desc: 'Quando um Disparo errar, o Núcleo usado não fica Quente até o início do seu próximo turno.' },
    { nome: 'Campo Condensado', desc: 'Sua esfera de Campo aumenta em 1,5m de raio ou seus efeitos duram 1 turno adicional.' },
    { nome: 'Mina Precisiva', desc: 'A Mina pode ser acionada à sua escolha e seus inimigos afetados ficam Desprevenidos até o fim do próximo turno.' },
    { nome: 'Afastamento Cinético', desc: 'O efeito Cinético empurra 1,5m adicionais e ainda causa 1d4 de dano de impacto ao atingir um obstáculo.' },
    { nome: 'Reparo Compartilhado', desc: 'Reparo Rápido pode atingir um aliado além de objeto ou construto e restaura 1d6 PV adicionais.' },
  ],
  Cozinheiro: [
    { nome: 'Estoque Farto', desc: 'Carrega +2 Porções e +2 Ingredientes.' },
    { nome: 'Mise en Place', desc: 'O primeiro Tempero de cada combate não custa PE.' },
    { nome: 'Tempero Dobrado', desc: 'Usa o Dado de Tempero do nível seguinte.' },
    { nome: 'Receita Antiga', desc: 'O Prato Cheio cura +1 Dado de Prato.' },
    { nome: 'Panela de Pressão', desc: 'A Porção extra da Cozinha Móvel leva 1 turno para ficar pronta, em vez de 1 minuto.' },
    { nome: 'Prova do Monstro', desc: 'Ao provar um Ingrediente recém-extraído, o mestre revela resistências e fraquezas da criatura.' },
    { nome: 'Faca Afiada', desc: 'Sua faca ganha +1 de dano em todos os golpes. Soma-se ao bônus de Domínio de Facas.' },
    { nome: 'Mão Leve', desc: 'Pode dar uma Porção a um aliado a até 6m, sem precisar estar ao lado dele.' },
  ],
  Druida: [
    { nome: 'Jardineiro de Bolso', desc: 'Carrega +2 Sementes. A primeira Semente que plantar em cada combate não custa PE.' },
    { nome: 'Estufa', desc: 'Uma vez por combate, uma Semente que plantar nasce já como Broto.' },
    { nome: 'Raiz Profunda', desc: 'Suas Sementes duram até o fim da cena, em vez de 4 turnos.' },
    { nome: 'Semente Dupla', desc: 'Pagando 2 PE adicionais, planta 2 Sementes do mesmo tipo na mesma ação.' },
    { nome: 'Veneno de Estufa', desc: 'Frutos de Espinheira também Envenenam o alvo por 1 turno, salvo se ele passar em Constituição contra sua CD.' },
    { nome: 'Casca Dura', desc: 'Restrito à Transformação Feral: Couro Grosso passa a dar +3 CA e RD 3, e você não fica Cansado ao fim da transformação.' },
    { nome: 'Laço Forte', desc: 'Restrito ao Companheiro Animal: enxerga pelos olhos da fera sem gastar ação e ela soma seu bônus de Natureza em Reflexos e Iniciativa.' },
    { nome: 'Toque Constante', desc: 'Toque Revitalizante pode ser usado como Reação por 2 PE adicionais e seu alcance passa a ser 6m.' },
  ],
  Espadachim: [
    { nome: 'Contra Perfeito', desc: 'Quando realizar um contra-ataque em combate, você recebe +2 no teste de ataque e rolagem de dano.' },
    { nome: 'Defesa Compacta', desc: 'Enquanto empunhar apenas uma arma, sem escudo ou arma adicional, recebe +2 em CA.' },
    { nome: 'Derrubar Compostura', desc: 'Ao acertar um ataque crítico com espada, reduz a CA do alvo em -1 por 1 turno. Acumulável até -3.' },
    { nome: 'Erro Previsto', desc: '1x por turno, ao errar um ataque corpo a corpo com espada, ganha +1 no próximo ataque contra o mesmo alvo. Acumulável até +3, encerra ao acertar.' },
    { nome: 'Estilo Toripuru', desc: 'Pode empunhar 3 espadas simultaneamente sem desvantagens. Ao acertar com uma delas, gaste 5 PE para realizar um ataque adicional com a terceira espada.' },
    { nome: 'Foco em Combate', desc: 'Se você acertar um inimigo e não for acertado até o início do seu próximo turno, ganha +2 na rolagem de dano do próximo ataque.' },
    { nome: 'Postura Inabalável', desc: 'Se não usar sua ação de movimento no turno, ganha +2 em CA no próximo turno.' },
    { nome: 'Promessa Secreta', desc: 'Gaste 2 PE para refazer um teste de resistência de Força, Destreza ou Vigor. Não pode ser usado em salvaguardas contra a Morte.' },
    { nome: 'Golpe Decisivo', desc: 'Ao reduzir o PV de um inimigo a 0 ou nocauteá-lo, recupera 1 PCE.' },
  ],
  Guerreiro: [
    { nome: 'Avanço Descomunal', desc: 'Se você correr pelo menos 6m em linha reta até seu inimigo antes de um ataque corpo a corpo, causa +2d6 no primeiro ataque contra ele.' },
    { nome: 'Fúria Adormecida', desc: 'Quando ficar com menos da metade dos PV, ganha +2 em testes de ataque e rolagens de dano corpo a corpo. Vantagem contra efeitos de medo nesse estado.' },
    { nome: 'Resistir à Dor', desc: 'Ao entrar em estado de Morrendo, pode fazer teste de Constituição (CD 20 + 5 por teste no mesmo combate). Se passar, encerra Morrendo e volta com 1d10 PV.' },
    { nome: 'Armamento Pesado', desc: 'Escolha um tipo de arma corpo a corpo. Recebe +3 em rolagens de dano com armas desse tipo.', evo: 'Seus ataques com o tipo escolhido ignoram 2 pontos de resistência do alvo. O bônus de dano aumenta para +4.', evoNivel: 10 },
    { nome: 'Potência Muscular', desc: 'Você consegue empunhar armas de duas mãos com apenas uma mão, sem sofrer penalidades.' },
    { nome: 'Imparável', desc: 'Uma vez por descanso longo, na primeira vez que entra em Morrendo, sai da condição e volta com PV igual a 2 × sua Constituição.', evo: 'Além do efeito básico, recebe vantagem em testes de Constituição feitos após levantar por 2 rodadas (não se aplica a salvaguardas contra a morte).', evoNivel: 10 },
    { nome: 'Defesa Concentrada', desc: 'Ao empunhar escudo, recebe +2 em CA e +1 em bloqueios.', evo: 'Os bônus aumentam para +3 em CA e +2 em bloqueios.', evoNivel: 10 },
    { nome: 'Bloqueio de Ferro', desc: 'Quando realiza um bloqueio bem-sucedido, recupera 2 PE (limitado pelo total de PE).' },
  ],
  Bardo: [
    { nome: 'Solo Musical', desc: 'Se não usar ação de movimento no turno, ganha +2 em CD no próximo turno (acumula até +4).', evo: 'O limite acumulativo aumenta para +8. Ao atingir +8, os bônus são resetados no turno seguinte.', evoNivel: 10 },
    { nome: 'Tema de Batalha', desc: 'Canção Bárbica concede +2 em testes de ataque ao alvo pela duração.', evo: 'O bônus aumenta para +3 em testes de ataque.', evoNivel: 10 },
    { nome: 'Remix de Cura', desc: 'Canção de Cura recebe +1d6 PV para os alvos na área.', evo: 'O dado adicional muda para +1d8 PV.', evoNivel: 10 },
    { nome: 'Caixa de Som', desc: 'Habilidades que afetam área recebem +3m de área de efeito.', evo: 'O bônus aumenta para +4,5m de área de efeito.', evoNivel: 10 },
    { nome: 'Coral Potente', desc: 'Escolha duas constâncias com aptidão. Você e aliados a até 4,5m recebem +2 em testes feitos à base dessas constâncias.' },
    { nome: 'Versatilidade', desc: 'Aprenda um talento de outra classe (exceto Aspectomante, Sonoriante, Obscuro, Feiticeiro e Mago).' },
    { nome: 'Interrompendo Roteiro', desc: 'Habilidades que utilizam ação bônus agora podem ser utilizadas fora do seu turno.' },
  ],
  Obscuro: [
    { nome: 'Fio do Vazio', desc: 'Enquanto Molde de Arma estiver ativo, margem de Acerto Crítico sobe em +1. Sempre que causar Acerto Crítico com ele, role +1 dado de dano extra do mesmo tipo da arma.' },
    { nome: 'Lâmina Insaciável', desc: 'Quando Molde de Arma reduzir criatura a 0 PV, recupera 1d6 PE. Uma vez por turno.' },
    { nome: 'Braço Longo', desc: 'Molde de Membro ganha +3m de alcance, cumulativo com a evolução do nível 9. Uma vez por turno, ao acertar ataque corpo a corpo através dele, realiza uma manobra de Manipulação Alheia sem custo adicional de ação.' },
    { nome: 'Passo Sombrio', desc: 'Enquanto estiver em penumbra ou escuridão, terreno difícil não reduz seu deslocamento.' },
    { nome: 'Véu Perene', desc: 'Os bônus de Enganação, Atuação e Furtividade do Molde de Manto permanecem ativos por 1 rodada após desfazer o Molde ou trocar para outro.' },
    { nome: 'Fio que Prende', desc: 'Sempre que Puxar ou Prender obtiver sucesso pelo Molde de Vínculo, o alvo fica Enfraquecido até o fim do próximo turno.' },
    { nome: 'Duplo Autônomo', desc: 'O clone do Molde de Duplo pode permanecer em campo após você trocar de posição com ele.' },
    { nome: 'Visão Compartilhada', desc: 'Enquanto Molde de Duplo estiver em campo, enxerga pelos olhos dele sem gastar ação.' },
    { nome: 'Troca Fluida', desc: 'Uma vez por turno, a primeira troca de Molde não custa PE.' },
    { nome: 'Mão Estranha', desc: 'Manipulação Alheia pode ser usada como reação por 3 PE adicionais e seu alcance aumenta para 18m.' },
    { nome: 'Sombras Ligadas', desc: 'Restrito ao Senhor das Feras Sombrias. Ao sofrer dano você ou uma sombra/fera, gaste 1 reação para dividir o dano igualmente entre até 2 outras sombras/feras em campo. Não reduz o dano total.' },
    { nome: 'Afeição Comum', desc: 'Restrito ao Senhor das Feras Sombrias. Feras que recebem ganho permanente de PV recebem +1d4 PV máximo adicional; evolução para +1d6 e depois +1d10.' },
  ],
  Mago: [
    { nome: 'Performance Mestre', desc: 'Ao acertar um ataque mágico, pode utilizar um truque na mesma ação.' },
    { nome: 'Nerd Mágico', desc: 'Descobre rapidamente pelo menos um detalhe de uma magia que veja. Recebe +3 em testes de Arcanismo para identificar magias, objetos, estruturas ou portadores de magia.' },
    { nome: 'Reserva Mental', desc: 'Possui cargas iguais ao modificador de Inteligência. Como ação bônus, gaste uma carga para recuperar 1d6 + Inteligência de Mana. Recupera as cargas em descanso longo.' },
    { nome: 'Mente Arcana', desc: 'Se não usar a ação de movimento no turno, recebe +2 em ataques mágicos até o fim do turno.' },
    { nome: 'Magia Silenciosa', desc: '+4 em Arcanismo para esconder a execução ou os rastros de suas magias.' },
    { nome: 'Mira Arcana', desc: 'Gaste 2 Mana para aumentar o alcance de uma magia em uma etapa; ataques mágicos ignoram penalidades de cobertura parcial.' },
    { nome: 'Auxílio Mágico', desc: 'Toque um aliado e gaste 2 Mana para conceder +1d8 em testes baseados em Inteligência por 10 minutos.' },
    { nome: 'Continuidade Paciente', desc: 'Pode guardar duas magias controladas adicionais.' },
    { nome: 'Controle Manual', desc: '+2 nos ataques de magias controladas.' },
    { nome: 'Magia Empilhada', desc: 'Uma vez por turno, ao lançar uma magia, pode lançar outra de volume 3 ou menor e do mesmo elemento na mesma ação, pagando o dobro da Mana original.' },
    { nome: 'Tiro Acumulado', desc: 'Pode lançar até duas magias guardadas usando uma ação bônus.' },
    { nome: 'Presença Mágica', desc: 'Enxerga rastros e auras mágicas através de até 1m de barreira sólida e recebe +4 em testes de Inteligência para identificá-los.' },
  ],
};
