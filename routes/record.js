import express from "express";
import {
  getRecordsByDefinitionId, 
  deleteRecordsByDefinitionId, 
  getRecordsByActiveDefinition,
  filterRecordsByThreshold,
  getRecordsFromLargeDefinitions,
  getRecordsAfterDate
} from "../controller/recordController.js";
import { verifyToken } from "../middleware/auth.js";
import genericController from "../controller/genericController.js";
import Record from "../model/Record.js";

const router = express.Router();

router.get("/active-definition", getRecordsByActiveDefinition);
router.post("/filter", filterRecordsByThreshold);
router.get("/large-definitions", getRecordsFromLargeDefinitions);
router.get("/recent", getRecordsAfterDate);


router.get("/:definition_id/GetAllRecords", getRecordsByDefinitionId);
router.post("/:definition_id/DeleteRecords", verifyToken, deleteRecordsByDefinitionId);
router.post("/:definition_id/UpdateRecordById/:id", genericController.update(Record));

export default router;