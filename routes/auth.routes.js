import { registor } from "../controllers/auth.controller.js";
import express from "express";

const router=express.Router()

router.post("/register", registor)
export default router;