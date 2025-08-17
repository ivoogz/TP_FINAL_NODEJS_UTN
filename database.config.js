import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONG_URI = process.env.MONGO_URI;

async function connectDB() {
  try {
    await mongoose.connect(MONG_URI)
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
} 
export default connectDB;