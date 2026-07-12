import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '@/lib/axios';
import { appointmentService } from '@/services/appointmentService';
import { clinicService } from '@/services/clinicService';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

type Step = 'department' | 'doctor' | 'datetime' | 'confirm';

interface Department {
  id: number;
  name: string;
  description?: string;
}

interface Doctor {
  id: number;
  name: string;
  department: { name: string };
}

export default function BookAppointment() {
  const [step, setStep] = useState<Step>('department');
  const [departments, setDepartments] = useState<Department[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);

  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('');

  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (step === 'department') {
      fetchDepartments();
    }
  }, [step]);

  useEffect(() => {
    if (step === 'doctor' && selectedDepartment) {
      fetchDoctors(selectedDepartment.id);
    }
  }, [step, selectedDepartment]);

  useEffect(() => {
    if (step === 'datetime' && selectedDoctor && selectedDate) {
      fetchTimeSlots(selectedDoctor.id, format(selectedDate, 'yyyy-MM-dd'));
    }
  }, [selectedDate]);

  const fetchDepartments = async () => {
    try {
      const { data } = await api.get('/clinic/departments');
      setDepartments(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load departments',
      });
    }
  };

  const fetchDoctors = async (departmentId: number) => {
    setIsLoading(true);
    try {
      const { data } = await api.get(`/clinic/doctors?departmentId=${departmentId}`);
      setDoctors(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load doctors',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTimeSlots = async (doctorId: number, date: string) => {
    setIsLoading(true);
    try {
      const { data } = await api.get(`/appointments/slots?doctorId=${doctorId}&date=${date}`);
      setTimeSlots(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load time slots',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) return;

    setIsLoading(true);
    setIsLoading(true);
    try {
      await appointmentService.create({
        Doctors_Doctor_ID: selectedDoctor.id,
        Appointment_Date: format(selectedDate, 'yyyy-MM-dd'),
        Start_Time: selectedTime,
        // serviceIds: [1], // TODO: Add service selection
      });

      toast({
        title: 'Success!',
        description: 'Your appointment has been booked.',
      });

      navigate('/patient');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Booking failed',
        description: error.response?.data?.message || 'Failed to book appointment',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: 'department', label: 'Department' },
      { key: 'doctor', label: 'Doctor' },
      { key: 'datetime', label: 'Date & Time' },
      { key: 'confirm', label: 'Confirm' },
    ];

    const currentIndex = steps.findIndex((s) => s.key === step);

    return (
      <div className="flex items-center justify-center gap-2 mb-8">
        {steps.map((s, index) => (
          <div key={s.key} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth ${index <= currentIndex
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
                  }`}
              >
                {index < currentIndex ? <Check className="w-4 h-4" /> : index + 1}
              </div>
              <span
                className={`text-sm font-medium ${index <= currentIndex ? 'text-foreground' : 'text-muted-foreground'
                  }`}
              >
                {s.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-2 ${index < currentIndex ? 'bg-primary' : 'bg-border'
                  }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/patient')}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Book Appointment</h1>
          <p className="text-muted-foreground">Follow the steps to book your appointment</p>
        </div>
      </div>

      {renderStepIndicator()}

      {/* Step 1: Select Department */}
      {step === 'department' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Select Department</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.map((dept) => (
              <Card
                key={dept.id}
                className={`p-6 cursor-pointer card-hover ${selectedDepartment?.id === dept.id
                  ? 'ring-2 ring-primary bg-primary/5'
                  : ''
                  }`}
                onClick={() => {
                  setSelectedDepartment(dept);
                  setSelectedDoctor(null);
                }}
              >
                <h3 className="font-semibold text-lg mb-1">{dept.name}</h3>
                {dept.description && (
                  <p className="text-sm text-muted-foreground">{dept.description}</p>
                )}
              </Card>
            ))}
          </div>
          <div className="flex justify-end">
            <Button
              onClick={() => setStep('doctor')}
              disabled={!selectedDepartment}
              className="gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Select Doctor */}
      {step === 'doctor' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Select Doctor</h2>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {doctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  className={`p-6 cursor-pointer card-hover ${selectedDoctor?.id === doctor.id
                    ? 'ring-2 ring-primary bg-primary/5'
                    : ''
                    }`}
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <h3 className="font-semibold text-lg mb-1">Dr. {doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">{doctor.department.name}</p>
                </Card>
              ))}
            </div>
          )}
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep('department')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={() => setStep('datetime')}
              disabled={!selectedDoctor}
              className="gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Select Date & Time */}
      {step === 'datetime' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Select Date & Time</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-4">Choose Date</h3>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date()}
                className="rounded-xl border shadow-sm bg-card"
              />
            </div>

            <div>
              <h3 className="font-medium mb-4">Choose Time</h3>
              {selectedDate ? (
                isLoading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : timeSlots.length === 0 ? (
                  <p className="text-muted-foreground">No available slots for this date</p>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 rounded-lg border text-sm font-medium transition-smooth ${selectedTime === time
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card hover:bg-accent'
                          }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )
              ) : (
                <p className="text-muted-foreground">Please select a date first</p>
              )}
            </div>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep('doctor')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={() => setStep('confirm')}
              disabled={!selectedDate || !selectedTime}
              className="gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Confirm */}
      {step === 'confirm' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Confirm Appointment</h2>

          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b">
                <span className="text-muted-foreground">Department</span>
                <span className="font-medium">{selectedDepartment?.name}</span>
              </div>
              <div className="flex justify-between py-3 border-b">
                <span className="text-muted-foreground">Doctor</span>
                <span className="font-medium">Dr. {selectedDoctor?.name}</span>
              </div>
              <div className="flex justify-between py-3 border-b">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">
                  {selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}
                </span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
            </div>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep('datetime')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleBookAppointment}
              disabled={isLoading}
              className="gap-2 bg-success hover:bg-success/90"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Booking...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Confirm Booking
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
