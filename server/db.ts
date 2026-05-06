import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

export async function ensureDbConnection() {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!connectionPromise) {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error("MONGODB_URI is not configured");
    }

    connectionPromise = mongoose
      .connect(mongoUri, {
        dbName: process.env.MONGODB_DB_NAME || "expense_spy",
      })
      .then((conn) => {
        console.log("MongoDB connected");
        return conn;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}
