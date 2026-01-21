import { getDb } from "./db.js";


export async function createUser(name) {
  try{
 const db = await getDb();
    
    const usersCollection = db.collection("users");
  const result = await usersCollection.insertOne({ name, isOnline: false, isAdmin: false });
  const insertedUser = await usersCollection.findOne({ _id: result.insertedId });
  return insertedUser;
  }catch(err){
    console.error("Error creating user:", err);
    throw err;
  }
}

