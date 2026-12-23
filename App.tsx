import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BANHOS, FLORES, ORACOES, ORIXAS, QUIZ, VELAS, WHATSAPP, fraseDoDia, resultadoQuiz } from './src/data';

type Tela = 'inicio' | 'oracoes' | 'oferendas' | 'amor' | 'conga' | 'quiz';
const OURO = '#FFD700', ROXO = '#7B2CBF', VERMELHO = '#E63946';

function Vela({ cor = '#FFD700', acesa }: { cor?: string; acesa: boolean }) {
  const chama = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!acesa) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(chama, { toValue: 1.25, duration: 280, useNativeDriver: true }),
      Animated.timing(chama, { toValue: 0.85, duration: 320, useNativeDriver: true }),
    ]));
    loop.start(); return () => loop.stop();
  }, [acesa]);
  return (
    <View style={{ alignItems: 'center', marginVertical: 10 }}>
      {acesa
        ? <Animated.Text style={{ fontSize: 44, transform: [{ scale: chama }] }}>🔥</Animated.Text>
        : <Text style={{ fontSize: 44, opacity: 0.25 }}>🔥</Text>}
      <View style={{ width: 54, height: 90, backgroundColor: cor, borderRadius: 10, borderWidth: 2, borderColor: OURO }} />
      <Text style={{ color: '#fff', marginTop: 6, fontSize: 16 }}>{acesa ? 'Vela acesa. Faça seu pedido com fé 🙏' : 'Vela apagada'}</Text>
    </View>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const grande = width >= 700;
  const [tela, setTela] = useState<Tela>('inicio');
  const [oracaoSel, setOracaoSel] = useState<string | null>(null);
  const [orixaSel, setOrixaSel] = useState<string | null>(null);
  const [velaAcesa, setVelaAcesa] = useState(false);
  const [respostas, setRespostas] = useState<string[]>([]);
  const [conga, setConga] = useState({ orixa: 'Oxum', vela: 'Amarela', flor: 'Rosa amarela' });
  const [congaAceso, setCongaAceso] = useState(false);

  useEffect(() => { AsyncStorage.getItem('conga').then(v => { if (v) setConga(JSON.parse(v)); }); }, []);
  const salvarConga = (novo: typeof conga) => { setConga(novo); AsyncStorage.setItem('conga', JSON.stringify(novo)); };
  const whats = (texto: string) => Linking.openURL(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`);
  const compartilhar = (texto: string) => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(texto)}`);

  const Botao = ({ titulo, cor, onPress }: any) => (
    <TouchableOpacity style={[s.botao, { backgroundColor: cor }]} onPress={onPress}>
      <Text style={s.botaoTexto}>{titulo}</Text>
    </TouchableOpacity>
  );
  const Voltar = () => <Botao titulo="⬅ Voltar ao início" cor="#333" onPress={() => { setTela('inicio'); setOracaoSel(null); setOrixaSel(null); }} />;

  return (
    <View style={s.fundo}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={[s.conteudo, grande && { maxWidth: 720, alignSelf: 'center', width: '100%' }]}>
        <Image source={require('./assets/logo.png')} style={[s.logo, { width: grande ? 320 : 240, height: grande ? 320 : 240 }]} resizeMode="contain" />
        <Text style={s.titulo}>AXÉ DO AMOR</Text>
        <Text style={s.sub}>Umbanda, Amor e Oração</Text>

        {tela === 'inicio' && <>
          <Text style={s.frase}>“{fraseDoDia()}”</Text>
          <Botao titulo="🙏 Orações" cor={ROXO} onPress={() => setTela('oracoes')} />
          <Botao titulo="🍯 Oferendas dos Orixás" cor="#9D4EDD" onPress={() => setTela('oferendas')} />
          <Botao titulo="🌹 Banhos e Amor" cor={VERMELHO} onPress={() => setTela('amor')} />
          <Botao titulo="🕯️ Meu Congá (altar virtual)" cor="#5A189A" onPress={() => setTela('conga')} />
          <Botao titulo="💬 Falar com a Mãe de Santo" cor="#128C4B" onPress={() => whats('Olá! Vim pelo app AXÉ DO AMOR e gostaria de atendimento espiritual.')} />
          <Text style={s.rodape}>Com respeito e fé. Orações e simpatias são devoção: nenhum resultado é garantido. Por Francis da Silva.</Text>
        </>}

        {tela === 'oracoes' && <>
          {!oracaoSel && ORACOES.map(o => (
            <TouchableOpacity key={o.id} style={[s.card, { borderColor: o.cor }]} onPress={() => { setOracaoSel(o.id); setVelaAcesa(false); }}>
              <Text style={s.cardTitulo}>{o.titulo}</Text><Text style={s.cardSub}>{o.entidade} • tocar para abrir</Text>
            </TouchableOpacity>
          ))}
          {oracaoSel && (() => { const o = ORACOES.find(x => x.id === oracaoSel)!; return <>
            <Text style={[s.titulo2, { color: o.cor }]}>{o.titulo}</Text>
            <Text style={s.texto}>{o.texto}</Text>
            <Vela cor={o.cor === '#FFFFFF' ? '#F8F9FA' : o.cor} acesa={velaAcesa} />
            <Botao titulo={velaAcesa ? '🕯️ Vela acesa' : '🕯️ Acender Vela Virtual'} cor={ROXO} onPress={() => setVelaAcesa(true)} />
            <Botao titulo="💬 Compartilhar oração no WhatsApp" cor="#128C4B" onPress={() => compartilhar(`${o.titulo}\n\n${o.texto}\n\n— AXÉ DO AMOR`)} />
            <Botao titulo="⬅ Outras orações" cor="#333" onPress={() => setOracaoSel(null)} />
          </>; })()}
          <Voltar />
        </>}

        {tela === 'oferendas' && <>
          <Text style={s.titulo2}>Oferendas — comidas dos Orixás</Text>
          {!orixaSel && ORIXAS.map(o => (
            <TouchableOpacity key={o.id} style={[s.card, { borderColor: o.cor }]} onPress={() => setOrixaSel(o.id)}>
              <Text style={s.cardTitulo}>{o.nome}</Text>
              <Text style={s.cardSub}>{o.dia} • {o.comida}</Text>
            </TouchableOpacity>
          ))}
          {orixaSel && (() => { const o = ORIXAS.find(x => x.id === orixaSel)!; return <>
            <Text style={[s.titulo2, { color: o.cor }]}>{o.nome}</Text>
            <Text style={s.texto}>📅 Dia: {o.dia}{'\n'}🍽️ Comida: {o.comida}{'\n'}🕯️ Vela: {o.vela}</Text>
            <Text style={s.titulo3}>Como preparar</Text><Text style={s.texto}>{o.preparar}</Text>
            <Text style={s.titulo3}>Como arriar</Text><Text style={s.texto}>{o.arriar}</Text>
            <Text style={s.titulo3}>O que pedir</Text><Text style={s.texto}>{o.pedir}</Text>
            <Text style={s.titulo3}>Oração</Text><Text style={s.texto}>{o.oracao}</Text>
            <Botao titulo="⬅ Todos os Orixás" cor="#333" onPress={() => setOrixaSel(null)} />
          </>; })()}
          <Voltar />
        </>}

        {tela === 'amor' && <>
          <Text style={s.titulo2}>Amor, simpatia e banhos</Text>
          {BANHOS.map(b => (
            <View key={b.id} style={[s.card, { borderColor: VERMELHO }]}>
              <Text style={s.cardTitulo}>{b.titulo}</Text>
              <Text style={s.texto}>🌿 {b.ingredientes}</Text>
              <Text style={s.texto}>{b.comoFazer}</Text>
            </View>
          ))}
          <Botao titulo="❤️ Quiz: Qual Orixá rege seu amor?" cor={VERMELHO} onPress={() => { setRespostas([]); setTela('quiz'); }} />
          <Voltar />
        </>}

        {tela === 'quiz' && <>
          <Text style={s.titulo2}>Qual Orixá rege seu amor?</Text>
          {respostas.length < QUIZ.length ? <>
            <Text style={s.texto}>Pergunta {respostas.length + 1} de {QUIZ.length}</Text>
            <Text style={s.titulo3}>{QUIZ[respostas.length].texto}</Text>
            {QUIZ[respostas.length].opcoes.map(op => (
              <Botao key={op.texto} titulo={op.texto} cor={ROXO} onPress={() => setRespostas([...respostas, op.orixa])} />
            ))}
          </> : <>
            <Text style={s.frase}>Seu amor é regido por {resultadoQuiz(respostas)} ❤️</Text>
            <Text style={s.texto}>Faça a oração e acenda sua vela virtual na tela de Orações, com fé e gratidão.</Text>
            <Botao titulo="🙏 Ir para as Orações" cor={ROXO} onPress={() => setTela('oracoes')} />
            <Botao titulo="💬 Compartilhar resultado" cor="#128C4B" onPress={() => compartilhar(`Meu amor é regido por ${resultadoQuiz(respostas)} ❤️ — AXÉ DO AMOR`)} />
          </>}
          <Voltar />
        </>}

        {tela === 'conga' && <>
          <Text style={s.titulo2}>Meu Congá — altar virtual</Text>
          <Text style={s.titulo3}>Escolha seu Orixá</Text>
          <View style={s.linha}>{ORIXAS.map(o => (
            <TouchableOpacity key={o.id} style={[s.chip, conga.orixa === o.nome && { backgroundColor: OURO }]} onPress={() => salvarConga({ ...conga, orixa: o.nome })}>
              <Text style={[s.chipTexto, conga.orixa === o.nome && { color: '#000' }]}>{o.nome}</Text>
            </TouchableOpacity>))}
          </View>
          <Text style={s.titulo3}>Cor da vela</Text>
          <View style={s.linha}>{VELAS.map(v => (
            <TouchableOpacity key={v} style={[s.chip, conga.vela === v && { backgroundColor: OURO }]} onPress={() => salvarConga({ ...conga, vela: v })}>
              <Text style={[s.chipTexto, conga.vela === v && { color: '#000' }]}>{v}</Text>
            </TouchableOpacity>))}
          </View>
          <Text style={s.titulo3}>Flor do altar</Text>
          <View style={s.linha}>{FLORES.map(f => (
            <TouchableOpacity key={f} style={[s.chip, conga.flor === f && { backgroundColor: OURO }]} onPress={() => salvarConga({ ...conga, flor: f })}>
              <Text style={[s.chipTexto, conga.flor === f && { color: '#000' }]}>{f}</Text>
            </TouchableOpacity>))}
          </View>
          <View style={[s.card, { borderColor: OURO, alignItems: 'center' }]}>
            <Text style={s.cardTitulo}>🕯️ Congá de {conga.orixa}</Text>
            <Text style={s.cardSub}>Vela {conga.vela.toLowerCase()} • {conga.flor}</Text>
            <Vela acesa={congaAceso} />
          </View>
          <Botao titulo="🕯️ Acender vela para meu Orixá hoje" cor={VERMELHO} onPress={() => setCongaAceso(true)} />
          <Voltar />
        </>}
      </ScrollView>
      <TouchableOpacity style={s.flutuante} onPress={() => whats('Olá! Vim pelo app AXÉ DO AMOR e gostaria de atendimento espiritual.')}>
        <Text style={{ fontSize: 30 }}>💬</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: '#12001F' },
  conteudo: { padding: 20, paddingBottom: 110, alignItems: 'stretch' },
  logo: { alignSelf: 'center', borderRadius: 999 },
  titulo: { color: OURO, fontSize: 40, fontWeight: '900', textAlign: 'center', marginTop: 8 },
  sub: { color: '#E0AAFF', fontSize: 20, textAlign: 'center', marginBottom: 14 },
  frase: { color: '#fff', fontSize: 24, fontWeight: '700', textAlign: 'center', marginVertical: 16, lineHeight: 32 },
  titulo2: { color: OURO, fontSize: 30, fontWeight: '900', textAlign: 'center', marginVertical: 14 },
  titulo3: { color: '#E0AAFF', fontSize: 22, fontWeight: '800', marginTop: 16, marginBottom: 6 },
  texto: { color: '#fff', fontSize: 19, lineHeight: 28, marginVertical: 6 },
  botao: { padding: 18, borderRadius: 16, marginVertical: 7, borderWidth: 2, borderColor: OURO },
  botaoTexto: { color: '#fff', fontSize: 21, fontWeight: '800', textAlign: 'center' },
  card: { backgroundColor: '#240046', borderWidth: 2, borderRadius: 16, padding: 16, marginVertical: 7 },
  cardTitulo: { color: '#fff', fontSize: 22, fontWeight: '800' },
  cardSub: { color: '#E0AAFF', fontSize: 17, marginTop: 4, lineHeight: 23 },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: '#3C096C', borderWidth: 1, borderColor: OURO, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 },
  chipTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
  rodape: { color: '#B8B8D1', fontSize: 15, textAlign: 'center', marginTop: 18, lineHeight: 21 },
  flutuante: { position: 'absolute', right: 18, bottom: 22, width: 66, height: 66, borderRadius: 33, backgroundColor: '#128C4B', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: OURO },
});
