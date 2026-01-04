import expenseSchema from "../models/expenseSchema.js";

export const addExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;
        const newExpense = await expenseSchema.create({
            title: title,
            amount: amount,
            category: category,
        });
        res.json({ success: true, message: "New Entry Added!" })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Some internal error occurred" })


    }
};
export const getExpense = async (req, res) => {
    try {
        const allExpense = await expenseSchema.find();
        res.json({ success: true, expenses: allExpense });
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Some internal error occurred" })


    }
};
export const deleteExpense = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        console.log(expense)
        if (!expense) {
            res.json({ success: false, message: "Entry Not Found!" })
        } else {
            await expenseSchema.findByIdAndDelete(req.params.id);
            res.json({ success: true, message: "Entry Deleted!" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Some internal error occurred" })


    }
};
export const updateExpense = async (req, res) => {
    try {
 const expense = await expenseSchema.findById(req.params.id);
 if (!expense) {
    res.json({ success: false, message: "Entry Not Found!" })
 } else {
    const modifiedExpense={};
    const{title,amount,category}=req.body;
    if(title)modifiedExpense.title=title;
    if(amount)modifiedExpense.amount=amount;
    if(category)modifiedExpense.category=category;
    await expenseSchema.findByIdAndUpdate(req.params.id,modifiedExpense)
    res.json({success:true,message:"Entry Updated!"});
 }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Some internal error occurred" })


    }
};
export const getSingeExpense = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        res.json({ success: true, expenseDetails: expense });
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Some internal error occurred" })


    }
};