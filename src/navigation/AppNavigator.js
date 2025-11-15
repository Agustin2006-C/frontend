import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../store/slices/authSlice';
import { AuthService } from '../services/authService';
import LoginScreen from '../screens/auth/LoginScreen';
import StudentNavigator from './StudentNavigator';
import TeacherNavigator from './TeacherNavigator';
import DirectorNavigator from './DirectorNavigator';
import Loading from '../components/common/Loading';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector(state => state.auth);

  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    try {
      const authData = await AuthService.checkAuth();
      if (authData) {
        dispatch(loginSuccess(authData));
      }
    } catch (error) {
      console.log('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  const getRoleNavigator = () => {
    if (!user) return null;

    switch (user.role) {
      case 'student':
        return <Stack.Screen name="StudentNavigator" component={StudentNavigator} />;
      case 'teacher':
        return <Stack.Screen name="TeacherNavigator" component={TeacherNavigator} />;
      case 'director':
        return <Stack.Screen name="DirectorNavigator" component={DirectorNavigator} />;
      default:
        return null;
    }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          getRoleNavigator()
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;