const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
const PORT = 5140;

app.use(cors());
app.use(bodyParser.json());

// POST /addmenu
app.post("/addmenu", (req, res) => {
    const { menuname, menudescription, price, category, imageurl } = req.body;

    if (!menuname || !menudescription || !price || !category || !imageurl) {
        return res.json({ status: "error", message: "All fields are required" });
    }

    const query = "INSERT INTO menu (menuname, menudescription, price, category, imageurl) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [menuname, menudescription, price, category, imageurl], (err, result) => {
        if (err) {
            console.error(err);
            return res.json({ status: "error", message: "Database error" });
        }
        return res.json({ status: "success", message: "Menu added successfully" });
    });
});

// GET /viewmenu
app.get("/viewmenu", (req, res) => {
    const query = "SELECT * FROM menu";
    db.query(query, (err, results) => {
        if (err) {
            console.error(err);
            return res.json({ status: "error", message: "Database error" });
        }
        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
