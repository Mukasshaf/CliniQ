const db = require('../config/db');

exports.getDepartments = async (req, res) => {
    try {
        const [departments] = await db.query('SELECT * FROM Departments');
        const formatted = departments.map(d => ({
            id: d.Department_ID,
            name: d.Department_Name,
            description: d.Description
        }));
        res.json(formatted);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getDoctors = async (req, res) => {
    const { departmentId } = req.query;
    try {
        let query = 'SELECT d.*, dep.Department_Name FROM Doctors d JOIN Departments dep ON d.Department_ID = dep.Department_ID';
        const params = [];

        if (departmentId) {
            query += ' WHERE d.Department_ID = ?';
            params.push(departmentId);
        }

        const [doctors] = await db.query(query, params);
        const formatted = doctors.map(d => ({
            id: d.Doctor_ID,
            name: `${d.First_Name} ${d.Last_Name}`,
            department: {
                name: d.Department_Name
            }
        }));
        res.json(formatted);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getAllPatients = async (req, res) => {
    try {
        const [patients] = await db.query('SELECT * FROM Patients ORDER BY First_Name');
        res.json(patients);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
