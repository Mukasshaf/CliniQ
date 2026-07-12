import { format } from 'date-fns';
import { Calendar, Clock, User, Building2, MapPin } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface AppointmentCardProps {
  appointment: {
    id: number;
    date: string;
    time: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show' | 'Rescheduled';
    doctorName?: string;
    department?: string;
    clinicAddress?: string;
    patientName?: string;
  };
  showPatient?: boolean;
  onComplete?: (id: number) => void;
  onCancel?: (id: number) => void;
}

export function AppointmentCard({
  appointment,
  showPatient = false,
  onComplete,
  onCancel
}: AppointmentCardProps) {
  const statusVariants: Record<string, string> = {
    Scheduled: 'badge-scheduled',
    Completed: 'badge-completed',
    Cancelled: 'badge-cancelled',
    'No-show': 'badge-destructive',
    Rescheduled: 'badge-warning',
  };

  const appointmentDate = appointment.date ? new Date(appointment.date) : null;
  const formattedDate =
    appointmentDate && !Number.isNaN(appointmentDate.getTime())
      ? format(appointmentDate, 'EEEE, MMMM d, yyyy')
      : 'Date not set';

  return (
    <Card className="p-6 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          {appointment.time && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{appointment.time}</span>
            </div>
          )}
        </div>
        <Badge className={`${statusVariants[appointment.status]} border`}>
          {appointment.status}
        </Badge>
      </div>

      <div className="space-y-2">
        {appointment.doctorName && (
          <>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Dr. {appointment.doctorName}</span>
            </div>
            {appointment.department && (
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {appointment.department}
                </span>
              </div>
            )}
            {appointment.clinicAddress && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {appointment.clinicAddress}
                </span>
              </div>
            )}
          </>
        )}

        {showPatient && appointment.patientName && (
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">{appointment.patientName}</span>
          </div>
        )}
      </div>

      {appointment.status === 'Scheduled' && (onComplete || onCancel) && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-border">
          {onComplete && (
            <button
              onClick={() => onComplete(appointment.id)}
              className="flex-1 px-4 py-2 bg-success text-success-foreground rounded-lg hover:bg-success/90 transition-base text-sm font-medium"
            >
              Complete Visit
            </button>
          )}
          {onCancel && (
            <button
              onClick={() => onCancel(appointment.id)}
              className="flex-1 px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-base text-sm font-medium"
            >
              Cancel
            </button>
          )}
        </div>
      )}
    </Card>
  );
}
