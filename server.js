// server.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import User from "./models/user.js";
import Product from "./models/product.js";
import Order from "./models/order.js";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection (async/await style)
const MONGO_URI = "mongodb+srv://<username>:<password>@cluster0.mongodb.net/ecommerce";

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ Connection error:", err);
    process.exit(1); // stop server if DB fails
  }
}
connectDB();

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the E-Commerce API 🚀");
});

// Seed products (runs once)
app.get("/seed", async (req, res) => {
  await Product.insertMany([
    { name: "Laptop", price: 50000, image: "" },
    { name: "Phone", price: 20000, image: "" },
    { name: "Headphones", price: 2000, image: "" }
  ]);
  res.send("Products added");
});

// Auth
app.post("/signup", async (req, res) => {
  await new User(req.body).save();
  res.json({ message: "Signup successful" });
});

app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (user) {
    res.json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

// Products
app.get("/products", async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// Checkout
app.post("/checkout", async (req, res) => {
  await new Order(req.body).save();
  res.json({ message: "Order placed" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));