import Record from "../model/Record.js";
import Definition from "../model/Definition.js";


export const getRecordsByDefinitionId = async (req, res) => {
  try {
    const definition_id = req.params.definition_id;
    const records = await Record.find({ definition_id: definition_id });
    res.json({ success: true, data: records });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const deleteRecordsByDefinitionId = async (req, res) => {
  try {
    
    const definition_id = req.params.definition_id; 
    const result = await Record.deleteMany({ definition_id: definition_id });
    res.json({ success: true, deleted: result.deletedCount });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getRecordsByActiveDefinition = async (req, res) => {
  try {
    const activeDef = await Definition.findOne({ active: true });
    if (!activeDef) {
      return res.json({ success: false, message: "Không có cấu trúc nào đang active" });
    }
    const records = await Record.find({ definition_id: activeDef._id });
    res.json({ success: true, data: records });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const filterRecordsByThreshold = async (req, res) => {
  try {
    const { key, min, max } = req.body; 
    const records = await Record.find({
      values: {
        $elemMatch: { key: key, value: { $gte: min, $lte: max } }
      }
    });
    res.json({ success: true, data: records });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getRecordsFromLargeDefinitions = async (req, res) => {
  try {
    const largeDefs = await Definition.find({ "columns.4": { $exists: true } });
    const defIds = largeDefs.map(def => def._id);
    const records = await Record.find({ definition_id: { $in: defIds } });
    res.json({ success: true, count: records.length, data: records });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getRecordsAfterDate = async (req, res) => {
  try {
    const targetDate = new Date("2026-02-01T00:00:00Z");
    const records = await Record.find({ created_date: { $gt: targetDate } });
    res.json({ success: true, count: records.length, data: records });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};