import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, clearError } from '../../store/slices/authSlice';
import { AuthService } from '../../services/authService';

const LoginScreen = ({ navigation }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'student'
  });
  
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector(state => state.auth);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAuth = async () => {
    if (!formData.email || !formData.password) {
      Alert.alert('Error', 'Por favor completa email y contraseña');
      return;
    }

    if (!isLogin && !formData.name) {
      Alert.alert('Error', 'Por favor ingresa tu nombre');
      return;
    }

    dispatch(loginStart());

    try {
      let result;

      if (isLogin) {
        result = await AuthService.loginUser({
          email: formData.email,
          password: formData.password
        });
      } else {
        result = await AuthService.registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        });
      }

      if (result.success) {
        dispatch(loginSuccess(result.user));
        Alert.alert('Éxito', `¡Bienvenido ${result.user.name}!`);
      } else {
        dispatch(loginFailure(result.error));
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      dispatch(loginFailure(error.message));
      Alert.alert('Error', error.message);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>🎓 Classroom App</Text>
          <Text style={styles.subtitle}>
            {isLogin ? 'Inicia sesión en tu cuenta' : 'Crea tu cuenta'}
          </Text>
        </View>

        <View style={styles.formContainer}>
          {!isLogin && (
            <TextInput
              style={styles.input}
              placeholder="Nombre completo"
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            value={formData.password}
            onChangeText={(value) => handleInputChange('password', value)}
            secureTextEntry
          />

          {!isLogin && (
            <View style={styles.roleContainer}>
              <Text style={styles.roleLabel}>Selecciona tu rol:</Text>
              <View style={styles.roleButtons}>
                <TouchableOpacity 
                  style={[
                    styles.roleButton, 
                    formData.role === 'student' && styles.roleButtonSelected
                  ]}
                  onPress={() => handleInputChange('role', 'student')}
                >
                  <Text style={styles.roleButtonText}>Estudiante</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.roleButton, 
                    formData.role === 'teacher' && styles.roleButtonSelected
                  ]}
                  onPress={() => handleInputChange('role', 'teacher')}
                >
                  <Text style={styles.roleButtonText}>Profesor</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <TouchableOpacity 
            style={[styles.authButton, isLoading && styles.buttonDisabled]}
            onPress={handleAuth}
            disabled={isLoading}
          >
            <Text style={styles.authButtonText}>
              {isLoading ? 'Cargando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.switchAuth}
            onPress={() => setIsLogin(!isLogin)}
          >
            <Text style={styles.switchAuthText}>
              {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6a11cb',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: 30,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  roleContainer: {
    marginBottom: 20,
  },
  roleLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  roleButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  roleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  roleButtonSelected: {
    backgroundColor: '#6a11cb',
  },
  roleButtonText: {
    color: '#333',
    fontWeight: '500',
  },
  authButton: {
    backgroundColor: '#6a11cb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  authButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  switchAuth: {
    alignItems: 'center',
  },
  switchAuthText: {
    color: '#6a11cb',
    fontSize: 14,
  },
});

export default LoginScreen;