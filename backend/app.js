const express = require('express');
const app = express();
app.use(express.json());
const port = 3000;
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));


app.get("/", (req, res) => {
    res.render("index.ejs");
})

app.get("/login", (req, res) => {
    res.render("login.ejs");
})

app.listen(port, () =>{
    console.log(`Server running on http://localhost:${port}`);
})