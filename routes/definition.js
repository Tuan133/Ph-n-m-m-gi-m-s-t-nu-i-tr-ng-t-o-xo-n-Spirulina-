import express from "express";
import { getActiveDefinition } from "../controller/definitionController.js";
import genericController from "../controller/genericController.js";
import Definition from "../model/Definition.js";

const router = express.Router();

router.post("/definitions", genericController.create(Definition));

router.get("/definitions", genericController.getAll(Definition));
router.get("/definitions/active", getActiveDefinition);

export default router;