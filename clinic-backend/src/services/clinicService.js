const db = require('../config/database');

// Get all departments

exports.getDepartments = async () => {
    const [departments] = await db.query('SELECT Department_ID as id, Department_Name as name, Description as description FROM Departments');
    return departments;
};

// Get doctors (optionally filtered by department)

exports.getDoctors = async (departmentId = null) => {
    let query = `
        SELECT d.Doctor_ID as id,
               CONCAT(d.First_Name, ' ', d.Last_Name) as name,
               dep.Department_Name as department
        FROM Doctors d
        LEFT JOIN Departments dep ON d.Department_ID = dep.Department_ID
    `;
    const params = [];

    if (departmentId) {
        query += ' WHERE d.Department_ID = ?';
        params.push(departmentId);
    }

    query += ' ORDER BY d.First_Name';
    const [doctors] = await db.query(query, params);
    return doctors;
};

// Get all patients (for doctor/receptionist)

exports.getAllPatients = async () => {
    const [patients] = await db.query('SELECT Patient_ID as id, First_Name as firstName, Date_of_Birth as dob, Phone_Number as phone, Email as email FROM Patients ORDER BY First_Name');
    return patients;
};
