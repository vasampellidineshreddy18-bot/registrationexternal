const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/index.html"));
});

app.post("/register", (req, res) => {
    const { name, email, password } = req.body;
    console.log(`New user: ${name} (${email})`);
    res.send(`<h3>Registration Successful!</h3><p>Welcome, ${name}</p>`);
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
