import { useEffect, useState } from 'react';
import { api } from '@/lib/axios';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Users, Phone, Mail, Calendar } from 'lucide-react';

export default function DoctorPatients() {
    const [patients, setPatients] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const { data } = await api.get('/doctor/patients');
            console.log('Patients data:', data);
            setPatients(data);
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to load patients',
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">My Patients</h1>
                <p className="text-muted-foreground">List of patients you have treated</p>
            </div>

            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="text-left p-4 font-medium text-muted-foreground">Patient</th>
                                <th className="text-left p-4 font-medium text-muted-foreground">Contact</th>
                                <th className="text-left p-4 font-medium text-muted-foreground">Date of Birth</th>
                                <th className="text-left p-4 font-medium text-muted-foreground">Last Visit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {patients.map((patient) => (
                                <tr key={patient.Patient_ID} className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                                {patient.First_Name.charAt(0)}
                                            </div>
                                            <span className="font-medium">{patient.First_Name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-sm">
                                                <Mail className="w-4 h-4 text-muted-foreground" />
                                                {patient.Email}
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Phone className="w-4 h-4 text-muted-foreground" />
                                                {patient.Phone_Number}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm">
                                        {format(new Date(patient.Date_of_Birth), 'MMM d, yyyy')}
                                    </td>
                                    <td className="p-4 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-muted-foreground" />
                                            {format(new Date(patient.lastVisit), 'MMM d, yyyy')}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {patients.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-muted-foreground">
                                        No patients found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
