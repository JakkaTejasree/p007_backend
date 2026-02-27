import { MongoClient } from 'mongodb';

const url = "mongodb+srv://klef:klef1029@cluster0.ipu5tt5.mongodb.net/?appName=Cluster0";
const dbname = "fedf";

const client = new MongoClient(url);

let db;

export async function connectDB() {
    if (!db) {
        await client.connect();
        db = client.db(dbname);
        console.log("Connected to MongoDB");
    }
    return db;
}