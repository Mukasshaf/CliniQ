const app = require('./app');
const db = require('./config/database');

const PORT = process.env.PORT || 3000;

// Retry logic for database connection
const connectWithRetry = async (retries = 5, delay = 5000) => {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const connection = await db.getConnection();
            await connection.ping();
            connection.release();
            console.log('Database connected successfully');
            return true;
        } catch (error) {
            console.log(`Database connection attempt ${attempt}/${retries} failed:`, error.message);
            console.log(`Using DB_HOST=${process.env.DB_HOST}, DB_USER=${process.env.DB_USER}, DB_NAME=${process.env.DB_NAME}`);
            if (attempt < retries) {
                console.log(`Retrying in ${delay / 1000} seconds...`);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }
    throw new Error('Failed to connect to database after all retries');
};

// Initialize database connection and start server
(async () => {
    try {
        await connectWithRetry();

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
