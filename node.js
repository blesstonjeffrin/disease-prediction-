const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.post("/api/data", (req, res) => {
    console.log(req.body);
    res.json({
        success: true,
        message: "Data received"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});