const JWT = require("jsonwebtoken");
const { JWT_SECRET } = require("../Config/Config");

async function AuthMiddleware(req, res, next) {
    try {
        console.log(req.headers.authorization);
        const authHeader = req.headers.authorization;

        const token = authHeader && authHeader.split(" ")[1];

        if (!token) {
            return res.json({
                success: false,
                message: "No Token!"
            })
        }

        const isValid = await JWT.verify(token, JWT_SECRET)

        if (!isValid) {
            return res.json({
                success: false,
                message: "Invalid Token!"
            })
        }
        req.user = isValid.username;
        next()

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { AuthMiddleware }