import express, {Request, Response} from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

const dbConnection = async()=>{
    const path = process.env.DB_URI || "";
    try {
        await mongoose.connect(path);
        console.log("Database connection established");
    } catch (err) {
        console.log("Error in connecting db : " + err);
    }
}

export {app, dbConnection};