const express = require("express")
const app = express()

const cors = require("cors")
const JWT = require("jsonwebtoken")
const { FRONTEND, JWT_SECRET } = require("../Config/Config")
const { AuthMiddleware } = require("../Middleware/auth.middleware")

app.use(cors({
    origin: FRONTEND,
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.post("/", async (req, res) => {
    try {
        console.log(req.body);
        const { username } = req.body;


        const token = await JWT.sign(
            { username, id: Date.now() },
            JWT_SECRET,
            { expiresIn: '10s' }
        )

        console.log(req.method);

        res.json({
            success: true,
            message: "Hello From Default Route",
            token
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
})


app.get("/profile", AuthMiddleware, (req, res) => {
    console.log(req.headers);

    res.json({
        success: true,
        message: "Hello From Profile Route",
    })
})
module.exports = app