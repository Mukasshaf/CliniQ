import { useEffect, useState } from 'react';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';

export default function DoctorSchedule() {
    const [schedule, setSchedule] = useState<any[]>([]);
    const [timeOff, setTimeOff] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [timeOffForm, setTimeOffForm] = useState({
        startDate: '',
        endDate: '',
        reason: ''
    });
    const { toast } = useToast();

    useEffect(() => {
        fetchSchedule();
    }, []);

    const fetchSchedule = async () => {
        try {
            const { data } = await api.get('/doctor/schedule');
            setSchedule(Array.isArray(data.weeklySchedule) ? data.weeklySchedule : []);
            setTimeOff(Array.isArray(data.timeOff) ? data.timeOff : []);
        } catch (error) {
            const errorMessage = (error as any).response?.data?.message || (error instanceof Error ? error.message : 'Failed to load schedule');
            toast({
                variant: 'destructive',
                title: 'Error',
                description: errorMessage,
            });
            console.error('Schedule fetch error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleTimeOffSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/doctor/time-off', timeOffForm);
            toast({
                title: 'Success',
                description: 'Time off added successfully',
            });
            await fetchSchedule();
            setTimeOffForm({ startDate: '', endDate: '', reason: '' });
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: error.response?.data?.message || 'Failed to add time off',
            });
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">My Schedule</h1>
                <p className="text-muted-foreground">Manage your working hours and time off</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Weekly Schedule */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-xl font-semibold">Weekly Hours</h2>
                    </div>

                    <div className="space-y-4">
                        {schedule.map((day) => (
                            <div key={day.Schedule_ID} className="flex items-center justify-between p-3 rounded-lg bg-secondary/5">
                                <span className="font-medium">{day.Day_of_Week}</span>
                                <span className="text-sm text-muted-foreground">
                                    {day.Start_Time} - {day.End_Time}
                                </span>
                            </div>
                        ))}
                        {schedule.length === 0 && <p className="text-muted-foreground">No schedule set.</p>}
                    </div>
                </div>

                {/* Time Off Request */}
                <div className="space-y-6">
                    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-warning" />
                            </div>
                            <h2 className="text-xl font-semibold">Request Time Off</h2>
                        </div>

                        <form onSubmit={handleTimeOffSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Start Date</Label>
                                    <Input
                                        type="date"
                                        required
                                        value={timeOffForm.startDate}
                                        onChange={e => setTimeOffForm({ ...timeOffForm, startDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>End Date</Label>
                                    <Input
                                        type="date"
                                        required
                                        value={timeOffForm.endDate}
                                        onChange={e => setTimeOffForm({ ...timeOffForm, endDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Reason</Label>
                                <Input
                                    placeholder="Vacation, Sick Leave, etc."
                                    value={timeOffForm.reason}
                                    onChange={e => setTimeOffForm({ ...timeOffForm, reason: e.target.value })}
                                />
                            </div>
                            <Button type="submit" className="w-full">Add Time Off</Button>
                        </form>
                    </div>

                    {/* Upcoming Time Off */}
                    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                        <h3 className="font-semibold mb-4">Upcoming Time Off</h3>
                        <div className="space-y-3">
                            {timeOff.map((off: any) => (
                                <div key={off.TimeOff_ID} className="p-3 rounded-lg bg-muted/50 text-sm">
                                    <div className="flex justify-between font-medium mb-1">
                                        <span>{format(new Date(off.Start_Datetime), 'MMM d')} - {format(new Date(off.End_Datetime), 'MMM d, yyyy')}</span>
                                    </div>
                                    <p className="text-muted-foreground">{off.Reason}</p>
                                </div>
                            ))}
                            {timeOff.length === 0 && <p className="text-sm text-muted-foreground">No upcoming time off.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
