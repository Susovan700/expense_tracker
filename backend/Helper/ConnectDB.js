import mongoose from "mongoose";

export default async function connectDB() {
    await mongoose.connect("mongodb+srv://susovansinhababu:Arijit700@cluster0.wnnch.mongodb.net/?appName=Cluster0");
    try{
        console.log("Connected to MongoDB");
    }
    catch(error){
        console.error("Error connecting to MongoDB", error);
    }
}