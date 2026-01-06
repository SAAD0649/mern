import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import    router from "./userrouter/userrouter.js"
import dotenv from "dotenv"
const app = express()
dotenv.config()
app.use(cors())
app.use(express.json())
const MONGOURI = "mongodb://localhost:27017/"
mongoose.connect(MONGOURI).then(()=>{console.log("Db connected")
    app.listen(8000,()=>{console.log("server running in Port 8000")})
    
}).catch((error)=>{console.log(error)})
app.use("/api",router)

