import { format } from 'date-fns';
import { Calendar, Clock, User, Building2 } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface AppointmentCardProps {
  appointment: {
    id: number;
    date: string;
    startTime: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled';
    doctor?: {
      name: string;
      department?: {
        name: string;
      };
    };
    patient?: {
      name: string;
    };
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
  const statusVariants = {
    Scheduled: 'badge-scheduled',
    Completed: 'badge-completed',
    Cancelled: 'badge-cancelled',
  };

  return (
    <Card className="p-6 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(appointment.date), 'EEEE, MMMM d, yyyy')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{appointment.startTime}</span>
          </div>
        </div>
        <Badge className={`${statusVariants[appointment.status]} border`}>
          {appointment.status}
        </Badge>
      </div>

      <div className="space-y-2">
        {appointment.doctor && (
          <>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Dr. {appointment.doctor.name}</span>
            </div>
            {appointment.doctor.department && (
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {appointment.doctor.department.name}
                </span>
              </div>
            )}
          </>
        )}

        {showPatient && appointment.patient && (
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">{appointment.patient.name}</span>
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
