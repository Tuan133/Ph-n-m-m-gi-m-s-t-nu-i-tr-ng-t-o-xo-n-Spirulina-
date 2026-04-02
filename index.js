import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./swaggerConfig.js"; // Gắn file chống lỗi vào

import definitionRoute from "./routes/definition.js";
import recordRoute from "./routes/record.js";
import userRoute from "./routes/user.js"; 
import seedData from "./seedData.js";

dotenv.config();

const app = express();
app.use(bodyParser.json());

// Khởi chạy Swagger trực tiếp từ Object JS, không cần quét comment nữa
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/api/Sensors", definitionRoute); 
app.use("/api/Sensors", recordRoute);
app.use("/api/Users", userRoute);

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;

mongoose
  .connect(MONGOURL)
  .then(async () => {
    console.log("Database connected successfully.");
    await seedData();
    app.listen(PORT, () => {
      console.log(`Server is running on port : ${PORT}`);
      console.log(`👉 Bấm vào đây để mở Swagger: http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((error) => console.log(error));