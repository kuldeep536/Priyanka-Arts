// const express = require("express"); 
// const cors = require("cors");
// const { default: mongoose } = require("mongoose");
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
const app = express(); 
const PORT = 5000 ; 
import dotenv from 'dotenv';
// const GalleryRoute = require("./Routes/GalleryRoute")
import Galrouter from "./Routes/GalleryRoute.js"
import Conrouter from './Routes/ContactRoute.js';

dotenv.config();      


console.log("ROUTER IMPORTED SUCCESSFULLY");


app.use(cors({
      origin: ["http://localhost:5173",
             "https://priyanka-arts.vercel.app"
      ]
}))

// Middleware: allows Express to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api',Galrouter); 
app.use('/api',Conrouter); 





app.get("/",(req,res)=>{
    res.send("App runnig")
})

// app.post("/api/machines",(req,res)=>{
//       const {name , location} = req.body
//       if(!name || !location){
//             return res.status(400).json({
//                   msg : "Invalid input "
//             })
//       }

//       return res.status(200).json({
//             msg : 'Machine added'
//       })
// })

mongoose.connect(process.env.MONGO_URI).then(()=>{
      console.log('MongoDb connected')

    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
      app.listen(process.env.PORT || PORT,()=>{
      console.log(`Server running at http://localhost:${process.env.PORT}`);
}); 
}) .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });

export default  app

