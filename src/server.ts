import dotenv from "dotenv";
dotenv.config({
    path: `.env.${process.env.NODE_ENV || "development"}`,
});

import express from "express";
import cors from "cors";
import helmet from "helmet";
import db from "./configs/db-connect-mysql";

const app = express();
const PORT = process.env.APP_PORT;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Library API is running" });
});

const start = async () => {
  try {
    await db.authenticate();
    console.log("Database connected successfully.");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

start();