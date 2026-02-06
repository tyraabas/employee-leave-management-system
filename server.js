const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();

app.use(express.json());

const db = new sqlite3.Database("database.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      password TEXT,
      role TEXT,
      annual_leave INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS leave_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      employee_id INTEGER,
      start_date TEXT,
      end_date TEXT,
      days INTEGER,
      status TEXT
    )
  `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});