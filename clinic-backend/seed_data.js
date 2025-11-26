const db = require('./config/db');
const bcrypt = require('bcrypt');

async function seedData() {
    console.log('Starting data seeding...');
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Create More Patients
        console.log('Creating Patients...');
        const patientsData = [
            ['Bob', 'Builder', '1985-05-20', '555-0101', 'bob@example.com', '123 Construction Ln'],
            ['Charlie', 'Chaplin', '1990-12-25', '555-0102', 'charlie@example.com', '456 Cinema St'],
            ['Diana', 'Prince', '1992-03-15', '555-0103', 'diana@example.com', '789 Themyscira Ave'],
            ['Evan', 'Wright', '1988-07-08', '555-0104', 'evan@example.com', '321 Writer Rd'],
            ['Fiona', 'Shrek', '1995-02-14', '555-0105', 'fiona@example.com', '654 Swamp Dr']
        ];

        const passwordHash = await bcrypt.hash('password123', 10);
        const patientRoleId = (await connection.query('SELECT Role_ID FROM Roles WHERE Role_Name = "Patient"'))[0][0].Role_ID;

        for (const p of patientsData) {
            // Check if patient exists
            const [exists] = await connection.query('SELECT Patient_ID FROM Patients WHERE Email = ?', [p[4]]);
            if (exists.length === 0) {
                // Insert Patient
                const [res] = await connection.query(
                    'INSERT INTO Patients (First_Name, Date_of_Birth, Phone_Number, Email) VALUES (?, ?, ?, ?)',
                    [`${p[0]} ${p[1]}`, p[2], p[3], p[4]]
                );
                const patientId = res.insertId;

                // Insert User
                const [userRes] = await connection.query(
                    'INSERT INTO Users (Email, Password_Hash, Patient_ID) VALUES (?, ?, ?)',
                    [p[4], passwordHash, patientId]
                );
                const userId = userRes.insertId;

                // Insert User_Role
                await connection.query(
                    'INSERT INTO User_Roles (User_ID, Role_ID) VALUES (?, ?)',
                    [userId, patientRoleId]
                );
            }
        }

        // 2. Ensure All Doctors have Users
        console.log('Checking Doctors...');
        const [doctors] = await connection.query('SELECT * FROM Doctors');
        const doctorRoleId = (await connection.query('SELECT Role_ID FROM Roles WHERE Role_Name = "Doctor"'))[0][0].Role_ID;

        for (const doc of doctors) {
            const email = `${doc.First_Name.toLowerCase()}.${doc.Last_Name.toLowerCase()}@clinic.com`;
            const [userExists] = await connection.query('SELECT User_ID FROM Users WHERE Doctor_ID = ?', [doc.Doctor_ID]);

            if (userExists.length === 0) {
                const [userRes] = await connection.query(
                    'INSERT INTO Users (Email, Password_Hash, Doctor_ID) VALUES (?, ?, ?)',
                    [email, passwordHash, doc.Doctor_ID]
                );
                const userId = userRes.insertId;
                await connection.query(
                    'INSERT INTO User_Roles (User_ID, Role_ID) VALUES (?, ?)',
                    [userId, doctorRoleId]
                );
                console.log(`Created user for Dr. ${doc.Last_Name}: ${email}`);
            }
        }

        // 3. Doctor Schedules (Ensure all have schedules)
        console.log('Updating Schedules...');
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const [locations] = await connection.query('SELECT Location_ID FROM Locations');
        const locationId = locations[0].Location_ID;

        for (const doc of doctors) {
            for (const day of days) {
                const [schedExists] = await connection.query(
                    'SELECT Schedule_ID FROM Doctor_Schedules WHERE Doctors_Doctor_ID = ? AND Day_of_Week = ?',
                    [doc.Doctor_ID, day]
                );
                if (schedExists.length === 0) {
                    await connection.query(
                        'INSERT INTO Doctor_Schedules (Doctors_Doctor_ID, Locations_Location_ID, Day_of_Week, Start_Time, End_Time) VALUES (?, ?, ?, "09:00:00", "17:00:00")',
                        [doc.Doctor_ID, locationId, day]
                    );
                }
            }
        }

        // 4. Time Off
        console.log('Adding Time Off...');
        const [timeOffExists] = await connection.query('SELECT * FROM Time_Off');
        if (timeOffExists.length === 0) {
            const docId = doctors[0].Doctor_ID;
            const nextMonth = new Date();
            nextMonth.setMonth(nextMonth.getMonth() + 1);
            const start = nextMonth.toISOString().split('T')[0];
            const end = new Date(nextMonth.setDate(nextMonth.getDate() + 2)).toISOString().split('T')[0];

            await connection.query(
                'INSERT INTO Time_Off (Doctors_Doctor_ID, Start_Datetime, End_Datetime, Reason) VALUES (?, ?, ?, "Conference")',
                [docId, start, end]
            );
        }

        // 5. Appointments & Medical Records & Invoices
        console.log('Creating Appointments...');
        const [allPatients] = await connection.query('SELECT Patient_ID FROM Patients');
        const [services] = await connection.query('SELECT Service_ID, Price FROM Services');

        // Helper to create appointment
        const createAppointment = async (patientId, doctorId, date, time, status) => {
            const [res] = await connection.query(
                'INSERT INTO Appointments (Patients_Patient_ID1, Doctors_Doctor_ID, Locations_Location_ID, Appointment_Date, Start_Time, End_Time, Status) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [patientId, doctorId, locationId, date, time, '00:00:00', status] // End time simplified
            );
            const apptId = res.insertId;

            // Link Service
            const service = services[Math.floor(Math.random() * services.length)];
            await connection.query(
                'INSERT INTO Appointment_Services (Appointments_Appointment_ID, Services_Service_ID) VALUES (?, ?)',
                [apptId, service.Service_ID]
            );

            return { apptId, price: service.Price };
        };

        // Past Appointments (Completed)
        for (let i = 0; i < 5; i++) {
            const patient = allPatients[i % allPatients.length];
            const doctor = doctors[i % doctors.length];
            const date = '2025-10-01'; // Past date
            const time = `1${i}:00:00`;

            const { apptId, price } = await createAppointment(patient.Patient_ID, doctor.Doctor_ID, date, time, 'Completed');

            // Medical Record
            await connection.query(
                'INSERT INTO Medical_Records (Appointments_Appointment_ID, Diagnosis, Prescription, Notes) VALUES (?, ?, ?, ?)',
                [apptId, 'Common Cold', 'Paracetamol', 'Patient recovering well']
            );

            // Invoice
            await connection.query(
                'INSERT INTO Invoices (Appointments_Appointment_ID, Total_Amount, Status) VALUES (?, ?, ?)',
                [apptId, price, 'Paid']
            );
        }

        // Future Appointments (Scheduled)
        for (let i = 0; i < 5; i++) {
            const patient = allPatients[(i + 1) % allPatients.length];
            const doctor = doctors[(i + 1) % doctors.length];
            const date = '2025-12-01'; // Future date
            const time = `09:${i}0:00`;

            await createAppointment(patient.Patient_ID, doctor.Doctor_ID, date, time, 'Scheduled');
        }

        await connection.commit();
        console.log('Data seeding completed successfully!');
    } catch (error) {
        await connection.rollback();
        console.error('Seeding failed:', error);
    } finally {
        connection.release();
        process.exit(0);
    }
}

seedData();
