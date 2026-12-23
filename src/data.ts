export const WHATSAPP = '5524999241413';

export const FRASES = [
  'Axé, meu filho, hoje é dia de fé e amor',
  'Quem tem fé, tem caminho aberto e coração em paz',
  'O amor que é seu encontra o caminho até você',
  'Acenda sua vela, faça seu pedido e confie',
  'Oxum adoça, Iemanjá acalma, Oxalá abençoa',
  'Fé não é pressa: é certeza no tempo certo',
  'Que seu dia seja de luz, amor e proteção',
];

export function fraseDoDia(d = new Date()): string {
  const inicio = new Date(d.getFullYear(), 0, 0);
  const dia = Math.floor((d.getTime() - inicio.getTime()) / 86400000);
  return FRASES[dia % FRASES.length];
}

export interface Oracao { id: string; titulo: string; entidade: string; cor: string; texto: string; }
export const ORACOES: Oracao[] = [
  { id: 'oxum', titulo: 'Oração para Oxum trazer amor', entidade: 'Mamãe Oxum', cor: '#FFD700',
    texto: 'Mamãe Oxum, senhora das águas doces e do amor,\nadoça meu coração e meus caminhos.\nQue eu saiba amar e ser amado(a) com respeito,\ncom verdade e com paz.\nAfasta de mim a tristeza e a solidão,\ne aproxima quem vem para somar.\nOra iê iê ô, Mamãe Oxum!\nQue assim seja, com fé e gratidão.' },
  { id: 'pomba-gira', titulo: 'Oração para Pomba Gira Rosa Caveira', entidade: 'Pomba Gira Rosa Caveira', cor: '#E63946',
    texto: 'Salve Pomba Gira Rosa Caveira,\nsenhora dos caminhos do amor e da verdade.\nSe for do merecimento e do bem de todos,\nabre os caminhos do meu coração,\nafasta o que me faz mal\ne traz clareza para minhas escolhas no amor.\nQue eu tenha força, autoestima e proteção.\nLaroyê, Pomba Gira! Axé!' },
  { id: 'oxala', titulo: 'Oração para Oxalá trazer paz no relacionamento', entidade: 'Pai Oxalá', cor: '#FFFFFF',
    texto: 'Pai Oxalá, senhor da paz e da paciência,\nabençoa meu relacionamento com calma e respeito.\nQue haja diálogo onde há silêncio,\nperdão onde há mágoa\ne amor onde há distância.\nCobre minha casa com seu manto branco de paz.\nÊpa Babá, meu Pai Oxalá!' },
  { id: 'iemanja', titulo: 'Oração para Iemanjá acalmar o coração', entidade: 'Mãe Iemanjá', cor: '#4CC9F0',
    texto: 'Mãe Iemanjá, rainha do mar,\nleva nas suas ondas toda a minha tristeza.\nAcalma meu coração, enxuga minhas lágrimas\ne me devolve a esperança no amor.\nQue suas águas lavem minha alma\ne tragam paz para os meus dias.\nOdoyá, minha Mãe Iemanjá!' },
];

export interface Orixa {
  id: string; nome: string; dia: string; cor: string; comida: string;
  preparar: string; arriar: string; pedir: string; vela: string; oracao: string;
}
const padrao = (nome: string) => `Salve ${nome}! Recebe minha oferenda com fé e gratidão. Abençoa meus caminhos, minha casa e meu coração. Axé!`;
export const ORIXAS: Orixa[] = [
  { id:'exu', nome:'Exu', dia:'Segunda-feira', cor:'#E63946', comida:'Farofa de dendê com pimenta, cachaça, charuto', preparar:'Faça a farofa com farinha de mandioca, azeite de dendê e pimenta, com respeito e pensamento firme.', arriar:'Arrie em local apropriado, longe de casa, pedindo licença. Nunca arriar sem orientação de quem conhece o fundamento.', pedir:'Abertura de caminhos, proteção e movimento na vida.', vela:'Preta e vermelha', oracao:padrao('Exu') },
  { id:'ogum', nome:'Ogum', dia:'Terça-feira', cor:'#2A9D8F', comida:'Feijoada, inhame assado, cerveja', preparar:'Prepare a feijoada ou asse o inhame com carinho, sem pressa.', arriar:'Arrie em local limpo, agradecendo pela força e pelo trabalho.', pedir:'Força, trabalho, coragem e vitória nas batalhas.', vela:'Vermelha ou azul', oracao:padrao('Ogum') },
  { id:'oxossi', nome:'Oxóssi', dia:'Quinta-feira', cor:'#38B000', comida:'Milho verde, coco, mel, frutas', preparar:'Cozinhe o milho verde e monte com frutas frescas e um fio de mel.', arriar:'Arrie perto da natureza, agradecendo pela fartura.', pedir:'Fartura, saúde e boas oportunidades.', vela:'Verde', oracao:padrao('Oxóssi') },
  { id:'xango', nome:'Xangô', dia:'Quarta-feira', cor:'#B08968', comida:'Amalá de quiabo, cerveja preta', preparar:'Cozinhe o quiabo picado até dar o ponto do amalá, com dendê.', arriar:'Arrie agradecendo e pedindo justiça com equilíbrio.', pedir:'Justiça, equilíbrio e verdade.', vela:'Marrom', oracao:padrao('Xangô') },
  { id:'iansa', nome:'Iansã / Oyá', dia:'Quarta-feira', cor:'#F77F00', comida:'Acarajé, abará, champanhe rosé', preparar:'Prepare o acarajé ou abará com respeito à tradição.', arriar:'Arrie pedindo movimento e coragem para mudar.', pedir:'Coragem, mudança e proteção contra tempestades.', vela:'Vermelha ou laranja', oracao:padrao('Iansã') },
  { id:'oxum', nome:'Oxum', dia:'Sábado', cor:'#FFD700', comida:'Canjica amarela, mel, champanhe, flores amarelas', preparar:'Cozinhe a canjica amarela, adoce com mel e enfeite com flores amarelas.', arriar:'Arrie perto de água doce, se possível, com pensamento de amor e gratidão.', pedir:'Amor, doçura, prosperidade e fertilidade.', vela:'Amarela ou dourada', oracao:padrao('Mamãe Oxum') },
  { id:'iemanja', nome:'Iemanjá', dia:'Sábado', cor:'#4CC9F0', comida:'Arroz branco, manjar, champanhe branco, rosas brancas', preparar:'Prepare o arroz branco ou manjar e separe rosas brancas.', arriar:'Arrie na beira do mar ou com uma bacia de água, agradecendo.', pedir:'Paz, proteção da família e coração calmo.', vela:'Branca ou azul clara', oracao:padrao('Mãe Iemanjá') },
  { id:'oxala', nome:'Oxalá', dia:'Sexta-feira', cor:'#FFFFFF', comida:'Canjica branca, arroz com leite, vinho branco', preparar:'Cozinhe a canjica branca sem tempero forte, tudo claro e limpo.', arriar:'Arrie em local limpo e tranquilo, de roupa clara se puder.', pedir:'Paz, paciência, saúde e clareza.', vela:'Branca', oracao:padrao('Pai Oxalá') },
  { id:'ibeji', nome:'Ibeji / Cosme e Damião', dia:'Domingo', cor:'#FF8FAB', comida:'Doces, balas, bolo, refrigerante', preparar:'Monte uma bandeja alegre com doces e bolo.', arriar:'Arrie com alegria e compartilhe doces com crianças.', pedir:'Alegria, saúde das crianças e leveza.', vela:'Rosa e azul', oracao:padrao('Ibeji') },
  { id:'nana', nome:'Nanã', dia:'Terça-feira', cor:'#9D4EDD', comida:'Pirão de batata, vinho tinto', preparar:'Prepare o pirão de batata com calma e respeito.', arriar:'Arrie agradecendo pela sabedoria dos mais velhos.', pedir:'Sabedoria, paciência e saúde.', vela:'Roxa ou lilás', oracao:padrao('Nanã') },
  { id:'omulu', nome:'Omulu / Obaluaê', dia:'Segunda-feira', cor:'#6C757D', comida:'Pipoca, feijão preto', preparar:'Estoure a pipoca sem sal e monte com respeito.', arriar:'Arrie pedindo saúde e cura, com muita reverência.', pedir:'Saúde, cura e proteção contra doenças.', vela:'Preta e branca', oracao:padrao('Omulu') },
  { id:'oxumare', nome:'Oxumarê', dia:'Terça-feira', cor:'#80ED99', comida:'Feijão fradinho, batata doce', preparar:'Cozinhe o feijão fradinho e a batata doce.', arriar:'Arrie agradecendo pelos ciclos e pela renovação.', pedir:'Renovação, prosperidade e equilíbrio.', vela:'Verde e amarela', oracao:padrao('Oxumarê') },
  { id:'logunede', nome:'Logunedé', dia:'Quinta-feira', cor:'#90E0EF', comida:'Milho, feijão, frutas', preparar:'Monte milho, feijão cozido e frutas frescas.', arriar:'Arrie perto da natureza, com alegria.', pedir:'Beleza, fartura e caminhos abertos.', vela:'Azul e amarela', oracao:padrao('Logunedé') },
  { id:'pomba-gira', nome:'Pomba Gira', dia:'Segunda e Sexta', cor:'#E63946', comida:'Champanhe rosé, cigarrilha, batom vermelho, rosa vermelha', preparar:'Separe a rosa vermelha, o batom e a champanhe rosé com respeito.', arriar:'Arrie em local apropriado, pedindo com verdade e sem fazer mal a ninguém.', pedir:'Amor, autoestima, proteção e caminhos no amor.', vela:'Vermelha', oracao:padrao('Pomba Gira') },
];

export interface Banho { id: string; titulo: string; ingredientes: string; comoFazer: string; }
export const BANHOS: Banho[] = [
  { id:'simpatia', titulo:'Simpatia para o amor (com fé e respeito)', ingredientes:'1 vela rosa, 1 copo de água, pétalas de rosa, seu pedido escrito num papel', comoFazer:'Numa sexta-feira, acenda a vela rosa com segurança, coloque o copo de água e as pétalas ao lado. Leia seu pedido em voz baixa, pedindo amor com respeito e livre-arbítrio de todos. Agradeça, deixe a vela terminar em local seguro e jogue a água numa planta. Simpatia é fé e intenção: nenhum resultado é garantido.' },
  { id:'banho-oxum', titulo:'Banho de Oxum para atrair amor', ingredientes:'Mel, pétalas de rosa amarela, canela em pau, 1 litro de água morna', comoFazer:'Ferva a água, desligue, junte as pétalas, a canela e uma colher de mel. Abafe 10 minutos, coe e, após o banho normal, jogue do pescoço para baixo pensando em amor e doçura. Não jogue na cabeça. Vista uma roupa clara ou amarela.' },
  { id:'banho-pomba', titulo:'Banho de Pomba Gira para autoestima e sedução', ingredientes:'Rosa vermelha, açúcar, um pouco de champanhe (opcional), 1 litro de água morna', comoFazer:'Ferva a água, desligue, junte as pétalas da rosa vermelha e uma colher de açúcar. Abafe, coe e jogue do pescoço para baixo após o banho, pensando na sua força e autoestima. Não jogue na cabeça. Se tiver alergia a algum ingrediente, não use.' },
];

export interface Pergunta { texto: string; opcoes: { texto: string; orixa: string }[]; }
export const QUIZ: Pergunta[] = [
  { texto:'No amor, você é mais...', opcoes:[{texto:'Doce e romântico(a)',orixa:'Oxum'},{texto:'Intenso(a) e sedutor(a)',orixa:'Pomba Gira'},{texto:'Calmo(a) e paciente',orixa:'Oxalá'},{texto:'Protetor(a) e acolhedor(a)',orixa:'Iemanjá'}] },
  { texto:'Seu elemento favorito é...', opcoes:[{texto:'Água doce e cachoeira',orixa:'Oxum'},{texto:'Fogo e noite',orixa:'Pomba Gira'},{texto:'Céu limpo e luz',orixa:'Oxalá'},{texto:'Mar e ondas',orixa:'Iemanjá'}] },
  { texto:'Sua cor no amor é...', opcoes:[{texto:'Dourado',orixa:'Oxum'},{texto:'Vermelho',orixa:'Pomba Gira'},{texto:'Branco',orixa:'Oxalá'},{texto:'Azul',orixa:'Iemanjá'}] },
  { texto:'Quando ama, você busca...', opcoes:[{texto:'Carinho e prosperidade a dois',orixa:'Oxum'},{texto:'Paixão e verdade',orixa:'Pomba Gira'},{texto:'Paz e parceria',orixa:'Oxalá'},{texto:'Família e cuidado',orixa:'Iemanjá'}] },
  { texto:'Seu pedido hoje seria...', opcoes:[{texto:'Adoçar meu caminho no amor',orixa:'Oxum'},{texto:'Abrir meus caminhos e minha autoestima',orixa:'Pomba Gira'},{texto:'Paz no meu relacionamento',orixa:'Oxalá'},{texto:'Acalmar meu coração',orixa:'Iemanjá'}] },
];
export function resultadoQuiz(respostas: string[]): string {
  const cont: Record<string, number> = {};
  respostas.forEach(r => { cont[r] = (cont[r] || 0) + 1; });
  return Object.entries(cont).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Oxum';
}
export const FLORES = ['Rosa vermelha', 'Rosa amarela', 'Rosa branca', 'Girassol', 'Lírio branco'];
export const VELAS = ['Vermelha', 'Amarela', 'Branca', 'Rosa', 'Azul', 'Roxa'];
