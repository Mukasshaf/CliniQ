import { api } from '@/lib/axios';
import { Department } from '@/types/db';

export const clinicService = {
    getDepartments: async () => {
        const { data } = await api.get<Department[]>('/clinic/departments');
        return data;
    }
};
