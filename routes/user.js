import express from "express";
import User from "../model/User.js";
import genericController from "../controller/genericController.js";
import { verifyToken } from "../middleware/auth.js"; 
import { login } from "../controller/authController.js"; 

const router = express.Router();

router.post("/login", login); 
router.post("/", genericController.create(User));
router.get("/", genericController.getAll(User));
router.delete("/:id", verifyToken, genericController.delet(User)); 

export default router;