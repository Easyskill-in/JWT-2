const app = require("./app.js")
const { PORT } = require("../Config/Config.js")

app.listen(PORT, () => {
    console.log(`Server is Running on PORT ${PORT}`);
})