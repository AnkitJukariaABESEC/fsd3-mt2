import mongoose from "mongoose";

/**
 * Connects to MongoDB using MONGODB_URI from environment variables
 * or falls back to local CampusComplaintDB.
 */
const connectDB = async () => {
  const mongoUri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/CampusComplaintDB";

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: "CampusComplaintDB",
    });
    console.log(
      `MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`
    );
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
