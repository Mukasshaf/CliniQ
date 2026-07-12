export interface User {
    User_ID: number;
    Email: string;
    Role: 'Patient' | 'Doctor' | 'Receptionist' | 'Admin';
}

export interface Patient {
    Patient_ID: number;
    First_Name: string;
    Last_Name: string;
    Date_of_Birth: string | null;
    Gender: 'Male' | 'Female' | 'Other' | null;
    Phone_Number: string;
    Email: string | null;
    Address: string | null;
    User_ID?: number;
}

export interface Doctor {
    Doctor_ID: number;
    First_Name: string;
    Last_Name: string;
    Specialization: string;
    Phone: string;
    Email: string;
    Department_ID: number;
    User_ID?: number;
}

export interface Department {
    Department_ID: number;
    Department_Name: string;
}

export interface Appointment {
    id: number;
    date: string;
    time: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show' | 'Rescheduled';

    // DB Fields (for creation/internal use)
    Doctors_Doctor_ID?: number;
    Patients_Patient_ID1?: number;
    Appointment_Date?: string;
    Start_Time?: string;
    serviceIds?: number[];

    // API Response Fields
    doctorName?: string;
    department?: string;
    patientName?: string;
    clinicAddress?: string;
}

export interface TimeOff {
    Time_Off_ID: number;
    Start_Datetime: string;
    End_Datetime: string;
    Reason: string;
    Doctors_Doctor_ID: number;
}

export interface Invoice {
    Invoice_ID: number;
    Total_Amount: number;
    Payment_Status: 'Pending' | 'Paid' | 'Cancelled';
    Payment_Date: string | null;
    Payment_Method: string | null;
    Appointments_Appointment_ID: number;
    Patients_Patient_ID: number;
}
