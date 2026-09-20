import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Calendar, FileText, Users, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AdminSummary {
  appointments: number;
  patients: number;
  invoices: number;
}

export default function AdminDashboard() {
  const [summary, setSummary] = useState<AdminSummary>({ appointments: 0, patients: 0, invoices: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const [appointments, patients, invoices] = await Promise.all([
          api.get('/appointments'),
          api.get('/clinic/patients'),
          api.get('/billing/invoices'),
        ]);

        setSummary({
          appointments: Array.isArray(appointments.data) ? appointments.data.length : 0,
          patients: Array.isArray(patients.data) ? patients.data.length : 0,
          invoices: Array.isArray(invoices.data) ? invoices.data.length : 0,
        });
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.response?.data?.error || 'Failed to load admin summary',
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadSummary();
  }, [toast]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Admin Overview</h1>
        </div>
        <p className="text-muted-foreground mt-2">Full clinic operations and billing access</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
          <Calendar className="w-6 h-6 text-primary mb-4" />
          <p className="text-3xl font-bold">{summary.appointments}</p>
          <p className="text-muted-foreground">All appointments</p>
        </div>
        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
          <Users className="w-6 h-6 text-primary mb-4" />
          <p className="text-3xl font-bold">{summary.patients}</p>
          <p className="text-muted-foreground">Registered patients</p>
        </div>
        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
          <FileText className="w-6 h-6 text-primary mb-4" />
          <p className="text-3xl font-bold">{summary.invoices}</p>
          <p className="text-muted-foreground">Invoices</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/receptionist/book"><Button>Book Appointment</Button></Link>
        <Link to="/receptionist/billing"><Button variant="outline">Manage Billing</Button></Link>
        <Link to="/doctor/patients"><Button variant="outline">View Patients</Button></Link>
        <Link to="/doctor/schedule"><Button variant="outline">View Schedules</Button></Link>
      </div>
    </div>
  );
}
