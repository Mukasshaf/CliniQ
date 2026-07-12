
exports.errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    require('fs').appendFileSync('error.log', new Date().toISOString() + ': ' + (err.stack || err.message || JSON.stringify(err)) + '\n');

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Server error';

    res.status(statusCode).json({
        success: false,
        error: message,
        statusCode
    });
};


exports.notFound = (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        statusCode: 404
    });
};
