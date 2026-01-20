import mongoose from "mongoose";


const connectDB = async () => {
await mongoose.connect("mongodb+srv://sourichowdhury74962_db_user:<db_password>@cluster0.lpbynyj.mongodb.net/?appName=Cluster0");
console.log("MongoDB Connected");
};


export default connectDB;