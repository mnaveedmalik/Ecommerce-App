require('dotenv').config();
const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
    let token;

    // Check karo ke header mein Authorization hai aur wo "Bearer" se shuru ho raha hai
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Token ko alag karo (Bearer [token])
            token = req.headers.authorization.split(' ')[1];

            // Token verify karo
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // User ki ID request object mein daal do taake aage use ho sake
            req.user = decoded.id;

            next(); // Agle step (Controller) par jao
        } catch (error) {
            res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        res.status(401).json({ message: "Not authorized, no token" });
    }
};

module.exports = { protect };