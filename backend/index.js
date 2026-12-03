import express from 'express'
import dotenv from 'dotenv'
import cors from "cors"
import user from './routes/user.js'
import routes from './routes/route.js'
import { connectDb } from './database/db.js';
const app=express();
dotenv.config()


// database
connectDb()
// routing
app.use(cors())
app.use(express.json())
app.use("/api",routes)
app.use("/api",user)

const PORT=process.env.PORT
app.listen(PORT,()=>{
    console.log(`server is running on PORT ${PORT}`);
})