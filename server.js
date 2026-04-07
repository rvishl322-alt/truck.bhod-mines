const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = "data.json";

app.get("/trucks", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

app.post("/add", (req, res) => {
    const newTruck = req.body;

    let data = JSON.parse(fs.readFileSync(FILE));
    data.push(newTruck);

    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

    res.json({ message: "Saved ✅" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));