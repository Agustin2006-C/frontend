// services/authService.js
class AuthService {
  static async loginUser(credentials) {
    // Simulación de login - en una app real aquí harías una petición a tu API
    return new Promise((resolve) => {
      setTimeout(() => {
        // Usuarios demo
        const demoUsers = {
          'profesor@demo.com': {
            id: '1',
            name: 'Profesor Demo',
            email: 'profesor@demo.com',
            role: 'teacher',
            authProvider: 'email'
          },
          'director@demo.com': {
            id: '2', 
            name: 'Director Demo',
            email: 'director@demo.com',
            role: 'director',
            authProvider: 'email'
          },
          'estudiante@demo.com': {
            id: '3',
            name: 'Estudiante Demo',
            email: 'estudiante@demo.com',
            role: 'student',
            authProvider: 'email'
          }
        };

        const user = demoUsers[credentials.email];
        
        if (user && credentials.password === '123456') {
          // Guardar en AsyncStorage o SecureStore
          this.setCurrentUser(user);
          resolve({
            success: true,
            user: user
          });
        } else {
          resolve({
            success: false,
            error: 'Credenciales inválidas'
          });
        }
      }, 1000);
    });
  }

  static async registerUser(userData) {
    // Simulación de registro
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          role: userData.role,
          authProvider: 'email'
        };

        // Guardar en AsyncStorage o SecureStore
        this.setCurrentUser(newUser);
        resolve({
          success: true,
          user: newUser
        });
      }, 1000);
    });
  }

  static async logout() {
    try {
      // Limpiar el almacenamiento local
      await this.clearCurrentUser();
      return { success: true };
    } catch (error) {
      console.error('Error durante logout:', error);
      return { success: false, error: error.message };
    }
  }

  static async getCurrentUser() {
    // Simulación de obtención de usuario desde almacenamiento
    // En una app real, esto vendría de AsyncStorage o SecureStore
    return new Promise((resolve) => {
      setTimeout(() => {
        // Para demo, siempre retornamos null para forzar login
        resolve(null);
        
        // En una app real, descomenta esto:
        // try {
        //   const userJson = await AsyncStorage.getItem('currentUser');
        //   resolve(userJson ? JSON.parse(userJson) : null);
        // } catch (error) {
        //   console.error('Error getting current user:', error);
        //   resolve(null);
        // }
      }, 100);
    });
  }

  static async setCurrentUser(user) {
    // Simulación de guardado de usuario
    // En una app real:
    // await AsyncStorage.setItem('currentUser', JSON.stringify(user));
    console.log('Usuario guardado:', user);
    return Promise.resolve();
  }

  static async clearCurrentUser() {
    // Simulación de limpieza de usuario
    // En una app real:
    // await AsyncStorage.removeItem('currentUser');
    console.log('Usuario eliminado del almacenamiento');
    return Promise.resolve();
  }
}

export { AuthService };