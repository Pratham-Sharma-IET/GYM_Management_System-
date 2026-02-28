import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";

const app = express();

app.use(bodyParser.json());

// CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// GET all users
app.get("/Users/getUsers", async (req, res) => {
  try {
    const fileContent = await fs.readFile("./data/Users.json");
    const users = JSON.parse(fileContent);
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Could not read users data." });
  }
});

// ADD a user
app.post("/Users/addUser", async (req, res) => {
  try {
    const newUser = req.body;
    const fileContent = await fs.readFile("./data/Users.json");
    const users = JSON.parse(fileContent);
    users.push(newUser);
    await fs.writeFile("./data/Users.json", JSON.stringify(users, null, 2));
    res.status(201).json({ message: "User added!" });
  } catch (err) {
    res.status(500).json({ message: "Could not add user." });
  }
});

// REMOVE a user by email
app.delete("/Users/removeUser/:email", async (req, res) => {
  try {
    const email = req.params.email;
    const fileContent = await fs.readFile("./data/Users.json");
    let users = JSON.parse(fileContent);
    const initialLength = users.length;
    users = users.filter((user) => user.email !== email);
    if (users.length === initialLength) {
      return res.status(404).json({ message: "User not found." });
    }
    await fs.writeFile("./data/Users.json", JSON.stringify(users, null, 2));
    res.status(200).json({ message: "User removed!" });
  } catch (err) {
    res.status(500).json({ message: "Could not remove user." });
  }
});

// Admin login
app.post("/Users/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const fileContent = await fs.readFile("./data/Users.json");
    const admins = JSON.parse(fileContent);
    const admin = admins.find(
      (admin) =>
        admin.email === email &&
        admin.password === password &&
        admin.admin === true,
    );
    if (admin) {
      res.status(200).json({ message: "Login successful!" });
    } else {
      res.status(401).json({ message: "Invalid credentials." });
    }
  } catch (err) {
    res.status(500).json({ message: "Could not process login." });
  }
});

// 404
app.use((req, res, next) => {
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(8080, () => {
  console.log("Server running on port 8080");
});
