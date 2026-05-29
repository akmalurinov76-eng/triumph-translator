import React, { useState, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, ActivityIndicator, StyleSheet,
  SafeAreaView, Clipboard, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { translateText } from '../services/claudeApi';

const COLORS = {
  primary: '#534AB7',
  primaryLight: '#EEEDFE',
  primaryDark: '#3C3489',
  bg: '#F8F8F8',
  card: '#FFFFFF',
  border: '#E8E8E8',
  text: '#1A1A1A',
  textMuted: '#888780',
  textLight: '#AAAAAA',
};

export default function TranslateScreen() {
  const [inputText, setInputText] = useState('');
  const [resultText, setResultText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [swapped, setSwapped] = useState(false);
  const [history, setHistory] = useState([
    { src: "Salom, qandaysiz?", tgt: "안녕하세요, 어떻게 지내세요?", dir: "uz→ko" },
    { src: "감사합니다", tgt: "Rahmat", dir: "ko→uz" },
  ]);

  const srcLang = swapped ? 'ko' : 'uz';
  const tgtLang = swapped ? 'uz' : 'ko';
  const srcLabel = swapped ? '한국어' : "O'zbek";
  const tgtLabel = swapped ? "O'zbek" : '한국어';

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setResultText('');
    try {
      const result = await translateText(inputText.trim(), srcLang, tgtLang);
      setResultText(result);
      setHistory(prev => [
        { src: inputText.trim(), tgt: result, dir: `${srcLang}→${tgtLang}` },
        ...prev.slice(0, 9),
      ]);
    } catch (e) {
      Alert.alert('Xatolik', e.message || 'Tarjima amalga oshmadi');
    } finally {
      setIsLoading(false);
    }
  }, [inputText, srcLang, tgtLang]);

  const handleSwap = () => {
    setSwapped(s => !s);
    setInputText(resultText);
    setResultText('');
  };

  const handleCopy = () => {
    if (resultText) {
      Clipboard.setString(resultText);
      Alert.alert('Nusxalandi!', '');
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView style={s.scroll} keyboardShouldPersistTaps="handled">
        <View style={s.header}>
          <View style={s.logoBox}>
            <Text style={s.logoText}>T</Text>
          </View>
          <View>
            <Text style={s.appName}>Triumph</Text>
            <Text style={s.appSub}>O'zbek · Koreys tarjimon</Text>
          </View>
        </View>

        <View style={s.langBar}>
          <View style={[s.langPill, s.langPillActive]}>
            <Text style={s.langPillTextActive}>{srcLabel}</Text>
          </View>
          <TouchableOpacity style={s.swapBtn} onPress={handleSwap}>
            <Ionicons name="swap-horizontal" size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
          <View style={s.langPill}>
            <Text style={s.langPillText}>{tgtLabel}</Text>
          </View>
        </View>

        <View style={s.inputCard}>
          <TextInput
            style={s.input}
            multiline
            placeholder="Matn kiriting..."
            placeholderTextColor={COLORS.textLight}
            value={inputText}
            onChangeText={setInputText}
            maxLength={500}
          />
          <Text style={s.charCount}>{inputText.length} / 500</Text>
        </View>

        <TouchableOpacity
          style={[s.translateBtn, !inputText.trim() && s.translateBtnDisabled]}
          onPress={handleTranslate}
          disabled={!inputText.trim() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <>
              <Ionicons name="language" size={18} color="white" />
              <Text style={s.translateBtnText}>Tarjima qilish</Text>
            </>
          )}
        </TouchableOpacity>

        {(resultText || isLoading) ? (
          <View style={s.resultCard}>
            <Text style={s.resultLang}>{tgtLabel} tili</Text>
            {isLoading ? (
              <ActivityIndicator color={COLORS.primary} style={{ marginVertical: 12 }} />
            ) : (
              <Text style={s.resultText}>{resultText}</Text>
            )}
            {resultText ? (
              <View style={s.actionRow}>
                <TouchableOpacity style={s.actBtn} onPress={handleCopy}>
                  <Ionicons name="copy-outline" size={14} color={COLORS.textMuted} />
                  <Text style={s.actBtnText}>Nusxa</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.actBtn}>
                  <Ionicons name="volume-medium-outline" size={14} color={COLORS.textMuted} />
                  <Text style={s.actBtnText}>Tinglash</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        ) : null}

        <Text style={s.sectionTitle}>So'nggi tarjimalar</Text>
        {history.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={s.histItem}
            onPress={() => { setInputText(item.src); setResultText(''); }}
          >
            <Text style={s.histDir}>{item.dir === 'uz→ko' ? "O'zbek → Koreys" : "Koreys → O'zbek"}</Text>
            <Text style={s.histSrc}>{item.src}</Text>
            <Text style={s.histTgt}>{item.tgt}</Text>
          </TouchableOpacity>
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 20, paddingBottom: 16 },
  logoBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: 'white', fontSize: 20, fontWeight: '700' },
  appName: { fontSize: 20, fontWeight: '600', color: COLORS.text },
  appSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 1 },
  langBar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  langPill: { flex: 1, paddingVertical: 9, borderRadius: 10, borderWidth: 0.5, borderColor: COLORS.border, backgroundColor: COLORS.card, alignItems: 'center' },
  langPillActive: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  langPillText: { fontSize: 13, fontWeight: '500', color: COLORS.textMuted },
  langPillTextActive: { fontSize: 13, fontWeight: '500', color: COLORS.primaryDark },
  swapBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 0.5, borderColor: COLORS.border, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  inputCard: { backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 0.5, borderColor: COLORS.border, padding: 12, marginBottom: 10 },
  input: { fontSize: 15, color: COLORS.text, minHeight: 80, textAlignVertical: 'top', lineHeight: 22 },
  charCount: { fontSize: 11, color: COLORS.textLight, textAlign: 'right', marginTop: 4 },
  translateBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: COLORS.primary, borderRadius: 12, paddingVertical: 14, marginBottom: 12 },
  translateBtnDisabled: { backgroundColor: COLORS.border },
  translateBtnText: { color: 'white', fontSize: 15, fontWeight: '500' },
  resultCard: { backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 0.5, borderColor: COLORS.border, padding: 14, marginBottom: 12 },
  resultLang: { fontSize: 11, color: COLORS.primary, fontWeight: '600', marginBottom: 6 },
  resultText: { fontSize: 16, color: COLORS.text, lineHeight: 24 },
  actionRow: { flexDirection: 'row', gap: 8, marginTop: 10, paddingTop: 10, borderTopWidth: 0.5, borderTopColor: COLORS.border },
  actBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 5, paddingHorizontal: 10, borderRadius: 20, borderWidth: 0.5, borderColor: COLORS.border },
  actBtnText: { fontSize: 12, color: COLORS.textMuted },
  sectionTitle: { fontSize: 14, fontWeight: '500', color: COLORS.text, marginBottom: 10 },
  histItem: { paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: COLORS.border },
  histDir: { fontSize: 10, color: COLORS.primary, fontWeight: '600', marginBottom: 3 },
  histSrc: { fontSize: 13, color: COLORS.text },
  histTgt: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
});
