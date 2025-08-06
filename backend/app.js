import express from 'express';
import mongoose from "mongoose";
import db from "./config/db.js";
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cookieParser());

app.use(express.json());
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

const port = 3000;

import allRoutes from "./routes/route.js"
app.use("/", allRoutes);

app.listen(port, () =>{
    console.log(`Server running on http://localhost:${port}`);
})