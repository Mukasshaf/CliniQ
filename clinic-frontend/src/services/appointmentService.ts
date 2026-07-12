import { api } from '@/lib/axios';
import { Appointment } from '@/types/db';

export const appointmentService = {
    getAll: async () => {
        const { data } = await api.get<Appointment[]>('/appointments');
        return data;
    },

    create: async (appointmentData: Partial<Appointment> & { serviceIds?: number[] }) => {
        const payload = {
            doctorId: appointmentData.Doctors_Doctor_ID,
            date: appointmentData.Appointment_Date,
            startTime: appointmentData.Start_Time,
            serviceIds: appointmentData.serviceIds || []
        };
        const { data } = await api.post('/appointments', payload);
        return data;
    },

    updateStatus: async (id: number, status: string) => {
        const { data } = await api.patch(`/appointments/${id}/status`, { status });
        return data;
    },

    getSlots: async (doctorId: number, date: string) => {
        const { data } = await api.get(`/appointments/slots?doctorId=${doctorId}&date=${date}`);
        return data;
    }
};
