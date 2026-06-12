const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {

    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {

        token = req.headers.authorization.split(" ")[1];

        try {

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            req.user = decoded;

            next();

        } catch (error) {

            return res.status(401).json({
                message: "Invalid Token"
            });

        }
    }

    if (!token) {

        return res.status(401).json({
            message: "No Token"
        });

    }
};

const instructorOnly = (req, res, next) => {

    if (req.user.role !== "instructor") {

        return res.status(403).json({
            message: "Instructor Access Only"
        });

    }

    next();
};

module.exports = {
    protect,
    instructorOnly
};