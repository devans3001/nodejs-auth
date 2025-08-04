import express from "express";
import dotenv from "dotenv";
import { connectToDb } from "./database/connectToDb.js";
import { router } from "./route/authRoute.js";
dotenv.config();

const app = express();

connectToDb();

app.use(express.json());

app.use("/api/auth", router);

app.listen(3000, () => console.log("server up"));
