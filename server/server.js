const express = require("express");
const cors = require("cors");   
const db = require("./db");
const app = express();
const PORT = 4000;

app.use(cors());                
app.use(express.json());

app.post("/register", (req, res) => {
  const { username, password } = req.body;
  db.run("INSERT INTO users (username, password) VALUES (?, ?)", [username, password], function(err){
    if (err) return res.status(400).json({ error: "User already exists" });
    res.json({ id: this.lastID, username });
  });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.get("SELECT * FROM users WHERE username=? AND password=?", [username, password], (err, row) => {
    if (err) return res.status(500).json({ error: "DB error" });
    if (!row) return res.status(400).json({ error: "Invalid credentials" });
    res.json({ message: "Login successful", user: row });
  });
});

app.get("/users", (req, res) => {
  db.all("SELECT id, username FROM users", (err, rows) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(rows);
  });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
