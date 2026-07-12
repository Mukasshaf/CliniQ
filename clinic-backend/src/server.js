require('dotenv').config();
const app = require('./app');
const db = require('./config/database');

const PORT = process.env.PORT || 3000;

// Initialize database connection and start server
(async () => {
    try {
        const connection = await db.getConnection();
        await connection.ping();
        connection.release();

        console.log('Database connected successfully');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log(`API Documentation: http://localhost:${PORT}/`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
})();

process.on('SIGINT', async () => {
    console.log('\nShutting down server...');
    try {
        await db.end();
        console.log('Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('Error during shutdown:', error);
        process.exit(1);
    }
});
