import mongoose from "mongoose";
//const MONGO_URI="mongodb://localhost:27017/expenseCrud";
const MONGO_URI="mongodb+srv://Harsha:111@cluster0.nu4j2bg.mongodb.net/expenseCrud";
const connectDb=async() => {
try {
    await mongoose.connect(MONGO_URI);
    console.log("MangoDb Connected")
} catch (error) {
    console.log(error);
  }
};
export default connectDb;

