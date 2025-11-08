import express from "express";


const PORT = 3000;
const app = express();


app.listen(PORT, (req,res)=>{
    console.log("server is runnin on port: ", PORT);
});