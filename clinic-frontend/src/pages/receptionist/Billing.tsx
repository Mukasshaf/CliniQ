import { useState, useEffect } from 'react';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { DollarSign, FileText, CheckCircle, Clock } from 'lucide-react';

export default function ReceptionistBilling() {
    const [unbilled, setUnbilled] = useState<any[]>([]);
    const [invoices, setInvoices] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedAppt, setSelectedAppt] = useState<any>(null);
    const [amount, setAmount] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [unbilledRes, invoicesRes] = await Promise.all([
                api.get('/billing/unbilled'),
                api.get('/billing/invoices')
            ]);
            setUnbilled(Array.isArray(unbilledRes.data) ? unbilledRes.data : []);
            setInvoices(Array.isArray(invoicesRes.data) ? invoicesRes.data : []);
        } catch (error: any) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || 'Failed to load billing data' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateInvoice = async () => {
        if (!amount || isNaN(Number(amount))) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please enter a valid amount' });
            return;
        }

        try {
            await api.post('/billing/invoices', {
                appointmentId: selectedAppt.id,
                amount: Number(amount)
            });
            toast({ title: 'Success', description: 'Invoice generated successfully' });
            setIsModalOpen(false);
            setAmount('');
            setSelectedAppt(null);
            fetchData();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.response?.data?.error || error.response?.data?.message || 'Failed to create invoice' });
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Billing & Invoices</h1>
                <p className="text-muted-foreground">Manage patient invoices and payments</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Unbilled Appointments */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Clock className="w-5 h-5 text-warning" /> Pending Invoices
                    </h2>
                    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                        <div className="divide-y divide-border">
                            {unbilled.map(appt => (
                                <div key={appt.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                                    <div>
                                        <p className="font-medium">{appt.patientName}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {format(new Date(appt.date), 'MMM d')} at {appt.time} • Dr. {appt.doctorName}
                                        </p>
                                    </div>
                                    <Dialog open={isModalOpen && selectedAppt?.id === appt.id} onOpenChange={(open) => {
                                        setIsModalOpen(open);
                                        if (open) setSelectedAppt(appt);
                                    }}>
                                        <DialogTrigger asChild>
                                            <Button size="sm" variant="outline" className="gap-2">
                                                <DollarSign className="w-4 h-4" /> Generate Invoice
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Generate Invoice</DialogTitle>
                                            </DialogHeader>
                                            <div className="py-4 space-y-4">
                                                <div className="p-3 bg-muted rounded-lg text-sm">
                                                    <p><strong>Patient:</strong> {appt.patientName}</p>
                                                    <p><strong>Doctor:</strong> {appt.doctorName}</p>
                                                    <p><strong>Date:</strong> {format(new Date(appt.date), 'MMM d, yyyy')}</p>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Total Amount ($)</Label>
                                                    <Input
                                                        type="number"
                                                        placeholder="0.00"
                                                        value={amount}
                                                        onChange={e => setAmount(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <DialogFooter>
                                                <Button onClick={handleCreateInvoice}>Create Invoice</Button>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            ))}
                            {unbilled.length === 0 && (
                                <div className="p-8 text-center text-muted-foreground">No pending appointments to bill.</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Invoice History */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" /> Invoice History
                    </h2>
                    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                        <div className="divide-y divide-border">
                            {invoices.map(inv => (
                                <div key={inv.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">{inv.patientName}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                                    inv.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {inv.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            Invoice #{inv.id} • ${inv.amount}
                                        </p>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        {format(new Date(inv.date), 'MMM d')}
                                    </div>
                                </div>
                            ))}
                            {invoices.length === 0 && (
                                <div className="p-8 text-center text-muted-foreground">No invoices found.</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
