import express from "express";
import {createServer} from "node:http"


import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./Controller/socketManger.js";
import userRoutes from "./Routes/user.route.js";

import cors from "cors";


const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port" ,process.env.PORT || 8000)
app.use(cors());
app.use(express.json({limit :"40kb"}));
app.use(express.urlencoded({limit:"40kb" ,extended :"true"}));


app.use("/api/v1/users",userRoutes)





const start = async ()=>{
    const connectionDB = await mongoose.connect("mongodb+srv://desaiprasad876_db_user:kwWC6DdICzz30qfg@cluster0.g0buaf3.mongodb.net/")

    console.log(`MONGO Connected DB host :  ${connectionDB.connection.host}`)
    server.listen(app.get("port"),()=>{
        console.log(`lising on port 8000...`)
    });

}







start();