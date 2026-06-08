import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView, ActivityIndicator, Alert, Linking, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // Pastikan library ini sudah terinstal

export default function LoginScreen() {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [isLoading, setIsLoading] = useState(false);

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true);
    try {
      const authUrl = provider === 'Google' 
        ? 'https://accounts.google.com' 
        : provider === 'Facebook' 
        ? 'https://www.facebook.com' 
        : 'https://appleid.apple.com';

      const supported = await Linking.canOpenURL(authUrl);
      if (supported) {
        await Linking.openURL(authUrl);
      } else {
        Alert.alert("Error", `Tidak dapat membuka ${provider} login.`);
      }
    } catch (error) {
      Alert.alert("Error", "Gagal menghubungkan ke layanan.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (mode !== 'forgot') router.replace('/(tabs)');
      else Alert.alert("Sukses", "Instruksi reset telah dikirim.");
    }, 1000);
  };

  return (
    <LinearGradient colors={['#004d40', '#00796b', '#004d40']} style={styles.gradient}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Ionicons name="logo-apple" size={60} color="#fff" style={{ alignSelf: 'center', marginBottom: 20 }} />
          <Text style={styles.title}>{mode === 'login' ? 'Selamat Datang' : mode === 'signup' ? 'Daftar' : 'Reset Password'}</Text>
          
          {mode !== 'forgot' && <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#b2dfdb" keyboardType="email-address" />}
          {mode === 'forgot' && <TextInput style={styles.input} placeholder="Email Terdaftar" placeholderTextColor="#b2dfdb" />}
          {mode !== 'forgot' && <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#b2dfdb" secureTextEntry />}
          {mode === 'signup' && <TextInput style={styles.input} placeholder="Konfirmasi Password" placeholderTextColor="#b2dfdb" secureTextEntry />}

          <TouchableOpacity style={styles.glowButton} onPress={handleAction}>
            {isLoading ? <ActivityIndicator color="#004d40" /> : <Text style={styles.buttonText}>{mode === 'login' ? 'LOGIN' : mode === 'signup' ? 'DAFTAR' : 'KIRIM'}</Text>}
          </TouchableOpacity>

          {mode === 'login' && (
            <View style={styles.footer}>
              <TouchableOpacity onPress={() => setMode('forgot')}><Text style={styles.linkText}>Lupa Password?</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => setMode('signup')}><Text style={styles.linkText}>Belum punya akun? <Text style={{fontWeight:'bold'}}>Daftar</Text></Text></TouchableOpacity>
              
              <View style={styles.divider}><Text style={{color: '#fff'}}>Atau masuk dengan</Text></View>
              <View style={styles.socialContainer}>
                <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialLogin('Google')}><Ionicons name="logo-google" size={24} color="#DB4437" /></TouchableOpacity>
                <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialLogin('Apple')}><Ionicons name="logo-apple" size={24} color="#000" /></TouchableOpacity>
                <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialLogin('Facebook')}><Ionicons name="logo-facebook" size={24} color="#4267B2" /></TouchableOpacity>
              </View>
            </View>
          )}

          {mode !== 'login' && (
            <TouchableOpacity onPress={() => setMode('login')} style={{marginTop: 20}}><Text style={styles.linkText}>Kembali ke Login</Text></TouchableOpacity>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flexGrow: 1, padding: 30, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 30, textAlign: 'center', color: '#fff' },
  input: { backgroundColor: 'rgba(255,255,255,0.15)', padding: 18, borderRadius: 15, marginBottom: 15, color: '#fff', fontSize: 16, borderLeftWidth: 3, borderLeftColor: '#00e676' },
  glowButton: { 
    backgroundColor: '#00e676', padding: 18, borderRadius: 50, alignItems: 'center',
    shadowColor: '#00e676', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 15, elevation: 10 
  },
  buttonText: { color: '#004d40', fontWeight: '900', fontSize: 16, letterSpacing: 1 },
  linkText: { color: '#fff', textAlign: 'center', marginTop: 15, opacity: 0.9 },
  divider: { alignItems: 'center', marginVertical: 20 },
  socialContainer: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
  socialBtn: { padding: 15, borderRadius: 50, backgroundColor: '#fff', width: 55, height: 55, alignItems: 'center', justifyContent: 'center' },
  footer: { marginTop: 20 }
});