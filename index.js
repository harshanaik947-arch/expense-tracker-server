import express from "express";
import connectDb from "./db.js";
//import expenseSchema from "./models/expenseSchema.js";
import expenseRoute from "./routes/expenseRoutes.js";
import cors from "cors";
const app=express();
app.use(express.json());
app.use(cors())
connectDb();
app.use("/api/expense",expenseRoute);

//TO insert the expense details
//app.post("/api/insert",async(req,res)=>{
    
const PORT=7000;
app.listen(PORT,()=>{
    console.log(`Server is Runnning on Port ${PORT}`);

});