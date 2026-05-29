import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  primary: '#534AB7', primaryLight: '#EEEDFE',
  bg: '#F8F8F8', card: '#FFFFFF',
  border: '#E8E8E8', text: '#1A1A1A', textMuted: '#888780',
};

export function CameraScreen() {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.content}>
        <Text style={s.title}>Kamera tarjimasi</Text>
        <Text style={s.sub}>Rasmni skanerlang — matn avtomatik tarjima qilinadi</Text>
        <TouchableOpacity style={s.camBtn}>
          <Ionicons name="camera" size={40} color={COLORS.textMuted} />
          <Text style={s.camText}>Rasm olish yoki galereya</Text>
        </TouchableOpacity>
        <View style={s.tipCard}>
          <Text style={s.tipText}>Maslahat: Koreys yoki o'zbek matnli istalgan rasmni skanerlang. Menyu, belgi, hujjat — hammasi ishlaydi.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

export function VoiceScreen() {
  const [active, setActive] = React.useState(false);
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.content}>
        <Text style={s.title}>Ovozli tarjima</Text>
        <Text style={s.sub}>Gapiring — real vaqtda tarjima qilinadi</Text>
        <View style={s.langBarV}>
          <View style={[s.langPill, s.langPillActive]}><Text style={s.lpTextA}>O'zbek</Text></View>
          <Ionicons name="swap-horizontal" size={20} color={COLORS.textMuted} />
          <View style={s.langPill}><Text style={s.lpText}>한국어</Text></View>
        </View>
        <TouchableOpacity
          style={[s.micBtn, active && s.micBtnActive]}
          onPress={() => setActive(a => !a)}
        >
          <Ionicons name={active ? 'stop' : 'mic'} size={36} color={active ? '#A32D2D' : COLORS.primary} />
        </TouchableOpacity>
        <Text style={s.micStatus}>{active ? 'Tinglayapman...' : 'Bosish va gapirish'}</Text>
        <View style={s.tipCard}>
          <Text style={s.tipText}>Suhbat rejimida ikki tomonlama tarjima — O'zbek va Koreys gapirishuvchilar orasida vosita bo'ladi.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F8F8F8'},
  content:{flex:1,paddingHorizontal:16,paddingTop:24},
  title:{fontSize:22,fontWeight:'600',color:'#1A1A1A',marginBottom:4},
  sub:{fontSize:13,color:'#888780',marginBottom:20},
  camBtn:{backgroundColor:'#FFFFFF',borderRadius:14,borderWidth:0.5,borderColor:'#E8E8E8',borderStyle:'dashed',height:180,alignItems:'center',justifyContent:'center',gap:10,marginBottom:16},
  camText:{fontSize:13,color:'#888780'},
  tipCard:{backgroundColor:'#EEEDFE',borderRadius:12,padding:12,borderWidth:0.5,borderColor:'#AFA9EC'},
  tipText:{fontSize:12,color:'#3C3489',lineHeight:18},
  langBarV:{flexDirection:'row',alignItems:'center',gap:8,marginBottom:32},
  langPill:{flex:1,paddingVertical:9,borderRadius:10,borderWidth:0.5,borderColor:'#E8E8E8',backgroundColor:'#FFFFFF',alignItems:'center'},
  langPillActive:{backgroundColor:'#EEEDFE',borderColor:'#534AB7'},
  lpText:{fontSize:13,fontWeight:'500',color:'#888780'},
  lpTextA:{fontSize:13,fontWeight:'500',color:'#3C3489'},
  micBtn:{width:80,height:80,borderRadius:40,backgroundColor:'#EEEDFE',borderWidth:2,borderColor:'#534AB7',alignItems:'center',justifyContent:'center',alignSelf:'center',marginBottom:12},
  micBtnActive:{backgroundColor:'#FCEBEB',borderColor:'#E24B4A'},
  micStatus:{fontSize:13,color:'#888780',textAlign:'center',marginBottom:24},
});

export default CameraScreen;
