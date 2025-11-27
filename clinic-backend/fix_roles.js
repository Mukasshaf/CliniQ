const db = require('./config/db');

async function fixRoles() {
    try {
        const connection = await db.getConnection();

        // Get Roles
        const [roles] = await connection.query('SELECT * FROM Roles');
        const roleMap = {};
        roles.forEach(r => roleMap[r.Role_Name] = r.Role_ID);

        // Get Users
        const [users] = await connection.query('SELECT * FROM Users');

        for (const user of users) {
            let roleId = null;

            if (user.Email.includes('reception')) {
                roleId = roleMap['Receptionist'];
            } else if (user.Email.includes('admin')) {
                roleId = roleMap['Admin'];
            } else if (user.Doctor_ID) {
                roleId = roleMap['Doctor'];
            } else if (user.Patient_ID) {
                roleId = roleMap['Patient'];
            }

            if (roleId) {
                // Check if role exists
                const [existing] = await connection.query(
                    'SELECT * FROM User_Roles WHERE User_ID = ? AND Role_ID = ?',
                    [user.User_ID, roleId]
                );

                if (existing.length === 0) {
                    await connection.query(
                        'INSERT INTO User_Roles (User_ID, Role_ID) VALUES (?, ?)',
                        [user.User_ID, roleId]
                    );
                    console.log(`Assigned role ${roleId} to ${user.Email}`);
                }
            } else {
                console.log(`Could not determine role for ${user.Email}`);
            }
        }

        console.log('Role fix completed.');
        process.exit(0);

    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

fixRoles();
