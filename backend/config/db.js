import mongoose from "mongoose";

export const connectDB=async () =>{
     mongoose.connect("mongodb+srv://gracenciyacheril_db_user:PKZAaZw0NWg1Ugai@cluster0.8hxgzz6.mongodb.net/Library")
    .then(()=>{
        console.log("DB Connected");
    })
}