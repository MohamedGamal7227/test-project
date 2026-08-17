import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import dotenv from 'dotenv';
dotenv.config();

await connectDB();
await Product.deleteMany();
await Product.insertMany([{name:"Book", price:100},{name:"Pen",price:10}]);
console.log("Seed complete");
process.exit();
