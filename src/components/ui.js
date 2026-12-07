import React from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView,
  StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  bg: '#F4F5F1', green: '#155742', dark: '#172720', muted: '#57665F',
  red: '#A63836', white: '#FFFFFF', line: '#DDE3DD', mint: '#E0F1E7',
  coral: '#FBE8E1', tint: '#C9F297', track: '#E4E8E2',
};

export const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { alignSelf: 'center', width: '100%', maxWidth: 640, padding: 20, gap: 16 },
  title: { color: colors.dark, fontWeight: '800', fontSize: 34, letterSpacing: -1.3 },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 21 },
  label: { color: colors.dark, fontWeight: '600', fontSize: 16 },
  section: { fontSize: 21, fontWeight: '700', color: colors.dark, letterSpacing: -0.6 },
  number: { color: colors.dark, fontWeight: '700', fontVariant: ['tabular-nums'] },
  input: { backgroundColor: colors.white, color: colors.dark, fontSize: 17,
    borderRadius: 15, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 16, paddingVertical: 14 },
  button: { alignItems: 'center', justifyContent: 'center', minHeight: 50,
    borderRadius: 16, backgroundColor: colors.green, paddingHorizontal: 18, paddingVertical: 12 },
  card: { padding: 17, backgroundColor: colors.white, borderRadius: 22, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  error: { color: colors.red, fontSize: 15 },
  link: { color: colors.green, fontWeight: '700', textAlign: 'center', padding: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 14 },
});

export function Button({ title, onPress, busy, disabled, danger }) {
  return <Pressable accessibilityRole="button" accessibilityState={{disabled: !!(busy || disabled), busy: !!busy}}
    disabled={busy || disabled} onPress={onPress}
    style={({pressed}) => [s.button, danger && {backgroundColor: colors.coral}, {opacity: busy || disabled ? 0.55 : pressed ? 0.8 : 1}]}>
    {busy ? <ActivityIndicator color={danger ? colors.red : 'white'}/> :
      <Text style={{fontSize: 16, fontWeight: '700', color: danger ? colors.red : 'white'}}>{title}</Text>}
  </Pressable>;
}
export function Field({ label, ...props }) {
  return <View style={{gap: 7}}><Text style={s.label}>{label}</Text>
    <TextInput accessibilityLabel={label} placeholderTextColor={colors.muted} style={s.input} {...props}/></View>;
}
export function FormPage({children, header = false}) {
  return <SafeAreaView style={s.page} edges={header ? ['left','right','bottom'] : ['top','left','right','bottom']}>
    <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={header && Platform.OS === 'ios' ? 90 : 0}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.content, {flexGrow: 1, justifyContent: header ? 'flex-start' : 'center'}]}>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
export function ErrorText({message}) {
  return message ? <Text accessibilityRole="alert" style={s.error}>{message}</Text> : null;
}
export function Loading() {
  return <SafeAreaView style={s.page}><View style={s.center}><ActivityIndicator size="large" color={colors.green}/>
    <Text style={s.subtitle}>Carregando…</Text></View></SafeAreaView>;
}
export function Segments({options, value, onChange, disabled}) {
  return <View style={{flexDirection:'row', backgroundColor:colors.track, padding:4, borderRadius:15}}>
    {options.map(([id, title]) => <Pressable key={id} disabled={disabled} onPress={() => onChange(id)}
      accessibilityRole="button" accessibilityState={{selected:id === value, disabled:!!disabled}}
      style={{flex:1, justifyContent:'center', minHeight:44, borderRadius:12, backgroundColor:id === value ? colors.white : 'transparent'}}>
      <Text style={{textAlign:'center', fontWeight:'600', color:id === value ? colors.dark : colors.muted}}>{title}</Text>
    </Pressable>)}
  </View>;
}
