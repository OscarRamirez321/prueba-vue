import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
});

// Si hay token guardado, usarlo en cada petición
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default {
    async login(email, password) {
        // Esta línea conecta con tu AuthController.php
        const response = await api.post('/login', { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.usuario));
        }
        return response.data;
    },
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
    getUser() {
        return JSON.parse(localStorage.getItem('user'));
    },
    getApi() { return api; } // Para usar axios en otras pantallas
};