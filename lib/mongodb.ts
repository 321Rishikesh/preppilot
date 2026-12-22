import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

export async function getDb() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://"))) {
    throw new Error("MONGODB_URI must be a complete mongodb:// or mongodb+srv:// connection string");
  }

  const clientPromise = globalForMongo.mongoClientPromise ?? new MongoClient(uri, {
    serverSelectionTimeoutMS: 10_000,
    connectTimeoutMS: 10_000,
  }).connect();
  if (process.env.NODE_ENV !== "production") globalForMongo.mongoClientPromise = clientPromise;
  try {
    const connectedClient = await clientPromise;
    return connectedClient.db(process.env.MONGODB_DB || "preppilot");
  } catch (error) {
    if (process.env.NODE_ENV !== "production" && globalForMongo.mongoClientPromise === clientPromise) {
      delete globalForMongo.mongoClientPromise;
    }
    throw error;
  }
}
