import { api } from '@/lib/axios';
import { User } from '@/types/db';

interface LoginResponse {
    token: string;
    user: {
        id: number;
        email: string;
        role: string;
        entityId: number;
    };
}

export const authService = {
    login: async (credentials: { email: string; password: string }) => {
        const { data } = await api.post<LoginResponse>('/auth/login', credentials);
        return data;
    },

    register: async (userData: any) => {
        const { data } = await api.post('/auth/register', userData);
        return data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    }
};
