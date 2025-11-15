import { API_CONFIG, getHeaders } from '../config/api';
import { AuthService } from './authService';

export const apiService = {
  async request(endpoint, options = {}) {
    const token = await AuthService.getToken();
    
    const config = {
      headers: getHeaders(token),
      ...options,
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, config);
      
      // Si el token es inválido, hacer logout
      if (response.status === 401) {
        await AuthService.logout();
        throw new Error('Sesión expirada');
      }

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error en la petición');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  },

  // Métodos HTTP simplificados
  get(endpoint) {
    return this.request(endpoint);
  },

  post(endpoint, body) {
    return this.request(endpoint, {
      method: 'POST',
      body,
    });
  },

  put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body,
    });
  },

  delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  },
};