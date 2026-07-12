import { api } from '@/lib/axios';
import { Doctor, Patient, TimeOff } from '@/types/db';

export const doctorService = {
    getAll: async (departmentId?: string) => {
        const url = departmentId ? `/clinic/doctors?department=${departmentId}` : '/clinic/doctors';
        const { data } = await api.get<Doctor[]>(url);
        return data;
    },

    getSchedule: async () => {
        const { data } = await api.get('/doctor/schedule');
        return data;
    },

    addTimeOff: async (timeOffData: Partial<TimeOff>) => {
        const { data } = await api.post('/doctor/time-off', timeOffData);
        return data;
    },

    getPatients: async () => {
        const { data } = await api.get<Patient[]>('/doctor/patients');
        return data;
    }
};
