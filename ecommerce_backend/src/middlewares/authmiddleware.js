const jwt = require("jsonwebtoken");
const User = require("../models/user"); // adjust path if needed





const authmiddleware = async (req, res, next) => {
    let token;

    try {
        // Check if token exists in Authorization header
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user to request (excluding password)
            req.user = await User.findById(decoded.userId).select("-password");

            if (!req.user) {
                return res.status(401).json({ message: "User not found" });
            }

            next(); // allow request to continue
        } else {
            return res.status(401).json({ message: "Not authorized, no token" });
        }
    } catch (error) {
        console.error("Auth error:", error);
        res.status(401).json({ message: "Not authorized, token failed" });
    }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
// console.log("Decoded:", decoded);
};

module.exports = authmiddleware;
