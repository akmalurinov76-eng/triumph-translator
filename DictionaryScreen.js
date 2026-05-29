import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, ActivityIndicator, StyleSheet, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lookupWord } from '../services/claudeApi';

const COLORS = {
  primary: '#534AB7',
  primaryLight: '#EEEDFE',
  primaryDark: '#3C3489',
  bg: '#F8F8F8', card: '#FFFFFF',
  border: '#E8E8E8', text: '#1A1A1A',
  textMuted: '#888780', textLight: '#AAAAAA',
};

export default function DictionaryScreen() {
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('ko');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recent] = useState([
    { word: '안녕하세요', meaning: 'Salom (rasmiy)', lang: 'ko' },
    { word: '감사합니다', meaning: 'Rahmat', lang: 'ko' },
    { word: 'rahmat', meaning: '감사합니다', lang: 'uz' },
  ]);

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await lookupWord(query.trim(), lang);
      setResult(data);
    } catch {
      setResult({ word: query, reading: '', meanings: ['Topilmadi'], partOfSpeech: '', examples: [] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView style={s.scroll} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>Lug'at</Text>

        <View style={s.langToggle}>
          <TouchableOpacity style={[s.tglBtn, lang==='ko' && s.tglActive]} onPress={()=>setLang('ko')}>
            <Text style={[s.tglText, lang==='ko' && s.tglTextActive]}>한국어</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.tglBtn, lang==='uz' && s.tglActive]} onPress={()=>setLang('uz')}>
            <Text style={[s.tglText, lang==='uz' && s.tglTextActive]}>O'zbek</Text>
          </TouchableOpacity>
        </View>

        <View style={s.searchBox}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={s.searchInput}
            placeholder={lang==='ko' ? 'Koreys so\'z qidiring...' : 'O\'zbek so\'z qidiring...'}
            placeholderTextColor={COLORS.textLight}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={search}
            returnKeyType="search"
          />
          {query.length>0 && (
            <TouchableOpacity onPress={()=>setQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={[s.searchBtn, !query.trim()&&s.searchBtnOff]} onPress={search} disabled={!query.trim()||loading}>
          {loading ? <ActivityIndicator color="white" size="small"/> : <Text style={s.searchBtnText}>Qidirish</Text>}
        </TouchableOpacity>

        {result && (
          <View style={s.wordCard}>
            <Text style={s.wordMain}>{result.word}</Text>
            {result.reading ? <Text style={s.wordRead}>[{result.reading}]</Text> : null}
            {result.partOfSpeech ? (
              <View style={s.tagRow}>
                <View style={s.tag}><Text style={s.tagText}>{result.partOfSpeech}</Text></View>
              </View>
            ) : null}
            {result.meanings?.map((m, i) => (
              <Text key={i} style={s.meaning}>{i+1}. {m}</Text>
            ))}
            {result.examples?.map((ex, i) => (
              <View key={i} style={s.exBox}>
                <Text style={s.exSrc}>{ex.source}</Text>
                <Text style={s.exTgt}>{ex.translation}</Text>
              </View>
            ))}
          </View>
        )}

        <Text style={s.sectionTitle}>Oxirgi qidirilganlar</Text>
        {recent.map((r, i) => (
          <TouchableOpacity key={i} style={s.recentItem} onPress={()=>{setQuery(r.word);setLang(r.lang);}}>
            <Text style={s.recentWord}>{r.word}</Text>
            <Text style={s.recentMeaning}>{r.meaning}</Text>
          </TouchableOpacity>
        ))}
        <View style={{height:24}}/>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F8F8F8'},
  scroll:{flex:1,paddingHorizontal:16},
  title:{fontSize:22,fontWeight:'600',color:'#1A1A1A',paddingTop:20,marginBottom:14},
  langToggle:{flexDirection:'row',gap:8,marginBottom:12},
  tglBtn:{flex:1,paddingVertical:8,borderRadius:10,borderWidth:0.5,borderColor:'#E8E8E8',backgroundColor:'#FFFFFF',alignItems:'center'},
  tglActive:{backgroundColor:'#EEEDFE',borderColor:'#534AB7'},
  tglText:{fontSize:13,fontWeight:'500',color:'#888780'},
  tglTextActive:{color:'#3C3489'},
  searchBox:{flexDirection:'row',alignItems:'center',gap:8,backgroundColor:'#FFFFFF',borderRadius:12,borderWidth:0.5,borderColor:'#E8E8E8',paddingHorizontal:12,paddingVertical:10,marginBottom:10},
  searchInput:{flex:1,fontSize:14,color:'#1A1A1A'},
  searchBtn:{backgroundColor:'#534AB7',borderRadius:12,paddingVertical:12,alignItems:'center',marginBottom:14},
  searchBtnOff:{backgroundColor:'#E8E8E8'},
  searchBtnText:{color:'white',fontSize:14,fontWeight:'500'},
  wordCard:{backgroundColor:'#FFFFFF',borderRadius:14,borderWidth:0.5,borderColor:'#E8E8E8',padding:16,marginBottom:14},
  wordMain:{fontSize:24,fontWeight:'600',color:'#1A1A1A',marginBottom:2},
  wordRead:{fontSize:13,color:'#888780',marginBottom:8},
  tagRow:{flexDirection:'row',flexWrap:'wrap',gap:6,marginBottom:8},
  tag:{backgroundColor:'#EEEDFE',borderRadius:20,paddingVertical:3,paddingHorizontal:10},
  tagText:{fontSize:11,color:'#3C3489',fontWeight:'500'},
  meaning:{fontSize:14,color:'#1A1A1A',marginBottom:4,lineHeight:20},
  exBox:{backgroundColor:'#F8F8F8',borderLeftWidth:2,borderLeftColor:'#534AB7',paddingLeft:10,paddingVertical:6,marginTop:8},
  exSrc:{fontSize:13,color:'#1A1A1A'},
  exTgt:{fontSize:12,color:'#888780',marginTop:2},
  sectionTitle:{fontSize:14,fontWeight:'500',color:'#1A1A1A',marginBottom:10},
  recentItem:{paddingVertical:10,borderBottomWidth:0.5,borderBottomColor:'#E8E8E8'},
  recentWord:{fontSize:14,color:'#1A1A1A',fontWeight:'500'},
  recentMeaning:{fontSize:12,color:'#888780',marginTop:2},
});
