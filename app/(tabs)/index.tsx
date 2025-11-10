// LoginScreen.tsx
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

type Props = {
  onLogin?: (email: string, password: string) => void;
  title?: string;
};

const isValidEmail = (email: string) =>
  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email);

const LoginScreen: React.FC<Props> = ({ onLogin, title = 'LOG IN' }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = useCallback(() => {
    if (!email.trim() || !password) {
      Alert.alert('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }
    if (!isValidEmail(email.trim())) {
      Alert.alert('รูปแบบอีเมลไม่ถูกต้อง');
      return;
    }

    setLoading(true);
    // จำลองการล็อกอิน (จริงๆ ให้เรียก API ที่นี่)
    setTimeout(() => {
      setLoading(false);
      Alert.alert('ล็อกอินสำเร็จ', `ยินดีต้อนรับ ${email}`);
      onLogin?.(email.trim(), password);
    }, 800);
  }, [email, password, onLogin]);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          returnKeyType="next"
          accessible
          accessibilityLabel="email input"
        />

        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, { marginBottom: 0, flex: 1 }]}
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
            returnKeyType="done"
            accessible
            accessibilityLabel="password input"
          />
          <TouchableOpacity
            style={styles.showBtn}
            onPress={() => setShowPassword((s) => !s)}
            accessibilityRole="button"
            accessibilityLabel="toggle password visibility"
          >
            <Text style={styles.showBtnText}>{showPassword ? 'ซ่อน' : 'แสดง'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="login button"
        >
          <Text style={styles.buttonText}>{loading ? 'กำลังเข้า...' : 'GET START'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    backgroundColor: '#F5F6FA',
  },
  title: {
    alignSelf: 'center',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 36,
    letterSpacing: 1,
  },
  input: {
    height: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 28,
    marginBottom: 16,
    backgroundColor: '#FFF',
    fontSize: 16,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  showBtn: {
    marginLeft: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  showBtnText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#007AFF',
    height: 50,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
});

export default LoginScreen;
