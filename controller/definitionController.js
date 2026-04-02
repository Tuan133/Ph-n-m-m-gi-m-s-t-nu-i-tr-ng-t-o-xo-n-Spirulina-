import Definition from "../model/Definition.js";

export const getActiveDefinition = async (req, res) => {
 try {
  const data = await Definition.findOne({ active: true });
  res.json({
   success: true,
   data: data
  });
 } catch (error) {
  res.json({
   success: false,
   message: error.message
  });
 }
};