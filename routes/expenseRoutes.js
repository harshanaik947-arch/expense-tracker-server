import express from "express"
import { addExpense, deleteExpense, getExpense, getSingeExpense, updateExpense } from "../controllers/expenseContollers.js";
const router=express.Router();

router.post("/insert",addExpense);
router.get("/view-all",getExpense);
router.get("/view/:id",getSingeExpense);
router.put("/edit/:id",updateExpense);
router.delete("/delete/:id",deleteExpense);

export default router;