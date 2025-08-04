

import express from "express";
import { currentUser, login, register } from "../controller/authController.js";

const router = express.Router()


router.post("/register",register)
router.post("/login",login)
router.get("/currentUser/:username",currentUser)

export {router}