import mongoose from "mongoose"
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

export const connectDb=async()=>{
   try {
    await mongoose.connect(process.env.DB_URL)
    console.log("mongodb connected succesfully")
    
   } catch (error) {
    console.log("connection faild",error.message)
   }
}