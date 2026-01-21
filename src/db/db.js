
import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;
if (!uri) {
  throw new Error("MONGO_URI is undefined. Make sure .env is loaded BEFORE importing db.js");
}

const client = new MongoClient(uri);
let db;

export async function connectMongo() {
  if (!db) {
    await client.connect();
    db = client.db(process.env.MONGO_DB_NAME);
    console.log("✅ MongoDB connected");
  }
  return db;
}


export async function getDb() {
  if (!db) {
    await connectMongo();
  }
  return db;
}
