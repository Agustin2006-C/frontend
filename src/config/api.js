// Configuración de tu API backend
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api', // Cambia por tu URL de backend
  TIMEOUT: 10000,
};

// Headers comunes
export const getHeaders = (token = null) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};