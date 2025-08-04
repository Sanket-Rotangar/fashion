// imports
import express from 'express';
import mongoose from "mongoose";
import db from "./config/db.js";   

const app = express();

// set up
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

const port = 3000;

// passing all routes
import allRoutes from "./routes/route.js"
app.use("/", allRoutes);

// app listening 
app.listen(port, () =>{
    console.log(`Server running on http://localhost:${port}`);
})