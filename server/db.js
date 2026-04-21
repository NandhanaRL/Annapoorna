const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",       
    password: "Nandhana28rl@",   
    database: "restaurant"
});

db.connect((err) => {
    if (err) {
        console.error("DB connection failed:", err);
    } else {
        console.log("Connected to MySQL database!");
    }
});

module.exports = db;
