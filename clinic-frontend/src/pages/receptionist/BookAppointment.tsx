import { useState, useEffect } from 'react';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Search, User, Plus } from 'lucide-react';

export default function ReceptionistBookAppointment() {
    const [patients, setPatients] = useState<any[]>([]);
    const [selectedPatient, setSelectedPatient] = useState<string>('');
    const [departments, setDepartments] = useState<any[]>([]);
    const [doctors, setDoctors] = useState<any[]>([]);
    const [selectedDept, setSelectedDept] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [date, setDate] = useState('');
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [selectedSlot, setSelectedSlot] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // New Patient Form State
    const [isNewPatientOpen, setIsNewPatientOpen] = useState(false);
    const [newPatient, setNewPatient] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: 'welcome123', // Default password
        dob: '',
        phone: '',
        address: ''
    });

    const { toast } = useToast();

    useEffect(() => {
        fetchPatients();
        fetchDepartments();
    }, []);

    useEffect(() => {
        if (selectedDept) {
            fetchDoctors(selectedDept);
        }
    }, [selectedDept]);

    useEffect(() => {
        if (selectedDoctor && date) {
            fetchSlots();
        }
    }, [selectedDoctor, date]);

    const fetchPatients = async () => {
        try {
            const { data } = await api.get('/clinic/patients');
            setPatients(data);
        } catch (error: any) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || 'Failed to load patients' });
        }
    };

    const fetchDepartments = async () => {
        try {
            const { data } = await api.get('/clinic/departments');
            setDepartments(data);
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || 'Failed to load departments' });
        }
    };

    const fetchDoctors = async (deptId: string) => {
        try {
            const { data } = await api.get(`/clinic/doctors?departmentId=${deptId}`);
            setDoctors(data);
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || 'Failed to load doctors' });
        }
    };

    const fetchSlots = async () => {
        try {
            const { data } = await api.get(`/appointments/slots?doctorId=${selectedDoctor}&date=${date}`);
            setAvailableSlots(data);
        } catch (error: any) {
            setAvailableSlots([]);
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || 'Failed to load available slots' });
        }
    };

    const handleBook = async () => {
        if (!selectedPatient || !selectedDoctor || !date || !selectedSlot) return;
        setIsLoading(true);
        try {
            await api.post('/appointments', {
                patientId: selectedPatient,
                doctorId: selectedDoctor,
                date,
                startTime: selectedSlot,
                reason: 'Booked by Receptionist'
            });
            toast({ title: 'Success', description: 'Appointment booked successfully' });
            setSelectedSlot('');
            setDate('');
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || error.response?.data?.message || 'Failed to book appointment' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreatePatient = async () => {
        try {
            await api.post('/auth/register', newPatient);
            toast({ title: 'Success', description: 'Patient created successfully' });
            setIsNewPatientOpen(false);
            fetchPatients(); // Refresh list
            setNewPatient({ firstName: '', lastName: '', email: '', password: 'welcome123', dob: '', phone: '', address: '' });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.message || 'Failed to create patient' });
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Book Patient Appointment</h1>
                <p className="text-muted-foreground">Schedule an appointment for a patient</p>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm space-y-6">
                {/* Patient Selection */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <Label>Select Patient</Label>
                        <Dialog open={isNewPatientOpen} onOpenChange={setIsNewPatientOpen}>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="sm" className="gap-2">
                                    <Plus className="w-4 h-4" /> New Patient
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Add New Patient</DialogTitle>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>First Name</Label>
                                            <Input value={newPatient.firstName} onChange={e => setNewPatient({ ...newPatient, firstName: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Last Name</Label>
                                            <Input value={newPatient.lastName} onChange={e => setNewPatient({ ...newPatient, lastName: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Email</Label>
                                        <Input type="email" value={newPatient.email} onChange={e => setNewPatient({ ...newPatient, email: e.target.value })} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Date of Birth</Label>
                                            <Input type="date" value={newPatient.dob} onChange={e => setNewPatient({ ...newPatient, dob: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Phone</Label>
                                            <Input value={newPatient.phone} onChange={e => setNewPatient({ ...newPatient, phone: e.target.value })} />
                                        </div>
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button onClick={handleCreatePatient}>Create Patient</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                    <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                        <SelectTrigger>
                            <SelectValue placeholder="Search patient..." />
                        </SelectTrigger>
                        <SelectContent>
                            {patients.map(p => (
                                <SelectItem key={p.id} value={p.id.toString()}>
                                    {p.firstName} ({p.email})
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Department & Doctor */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Department</Label>
                        <Select value={selectedDept} onValueChange={setSelectedDept}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Department" />
                            </SelectTrigger>
                            <SelectContent>
                                {departments.map(d => (
                                    <SelectItem key={d.id} value={d.id.toString()}>{d.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Doctor</Label>
                        <Select value={selectedDoctor} onValueChange={setSelectedDoctor} disabled={!selectedDept}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Doctor" />
                            </SelectTrigger>
                            <SelectContent>
                                {doctors.map(d => (
                                    <SelectItem key={d.id} value={d.id.toString()}>{d.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Date</Label>
                        <Input type="date" value={date} onChange={e => setDate(e.target.value)} min={format(new Date(), 'yyyy-MM-dd')} />
                    </div>
                    <div className="space-y-2">
                        <Label>Time Slot</Label>
                        <Select value={selectedSlot} onValueChange={setSelectedSlot} disabled={!date || availableSlots.length === 0}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Time" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableSlots.map(slot => (
                                    <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {date && availableSlots.length === 0 && (
                            <p className="text-sm text-destructive mt-1">No slots available for this date (Doctor may be off).</p>
                        )}
                    </div>
                </div>

                <Button className="w-full" onClick={handleBook} disabled={isLoading || !selectedSlot}>
                    {isLoading ? 'Booking...' : 'Confirm Booking'}
                </Button>
            </div>
        </div>
    );
}
