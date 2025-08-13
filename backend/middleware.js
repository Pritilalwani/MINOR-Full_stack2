const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token.' });
        }

        const { role } = decoded;
        if (role === 'psychologist') {
            req.psychologist = decoded;
        } else if (role === 'user') {
            req.user = decoded;
        } else {
            return res.status(403).json({ error: 'Invalid role.' });
        }

        next();
    });
};

module.exports = authenticateToken;
