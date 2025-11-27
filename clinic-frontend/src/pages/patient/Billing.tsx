import { useState, useEffect } from 'react';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { FileText, CreditCard, CheckCircle } from 'lucide-react';

export default function PatientBilling() {
    const [invoices, setInvoices] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        fetchInvoices();
    }, []);

    const fetchInvoices = async () => {
        try {
            const { data } = await api.get('/billing/invoices');
            setInvoices(data);
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to load invoices' });
        } finally {
            setIsLoading(false);
        }
    };

    const handlePay = async (id: number) => {
        try {
            await api.patch(`/billing/invoices/${id}`, { status: 'Paid' });
            toast({ title: 'Success', description: 'Payment successful!' });
            fetchInvoices();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: 'Payment failed' });
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">My Bills</h1>
                <p className="text-muted-foreground">View and pay your medical invoices</p>
            </div>

            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="divide-y divide-border">
                    {invoices.map(inv => (
                        <div key={inv.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-muted/50 transition-colors">
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="font-semibold text-lg">Invoice #{inv.id}</h3>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                            inv.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {inv.status}
                                    </span>
                                </div>
                                <p className="text-muted-foreground">
                                    {format(new Date(inv.date), 'MMMM d, yyyy')} • Dr. {inv.doctorName}
                                </p>
                                <p className="font-medium text-xl mt-2">${inv.amount}</p>
                            </div>

                            {inv.status === 'Pending' ? (
                                <Button onClick={() => handlePay(inv.id)} className="gap-2">
                                    <CreditCard className="w-4 h-4" /> Pay Now
                                </Button>
                            ) : (
                                <div className="flex items-center gap-2 text-green-600 font-medium">
                                    <CheckCircle className="w-5 h-5" /> Paid
                                </div>
                            )}
                        </div>
                    ))}
                    {invoices.length === 0 && (
                        <div className="p-12 text-center text-muted-foreground">
                            <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />
                            <p>No invoices found.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
