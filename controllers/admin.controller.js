const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Category = require("../models/Category");

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    console.log("❌ GET USERS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("items.product")
      .populate("address");
    res.status(200).json(orders);
  } catch (err) {
    console.log("❌ GET ALL ORDERS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category")
      .populate("subcategory");
    res.status(200).json(products);
  } catch (err) {
    console.log("❌ GET ALL PRODUCTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json(order);
  } catch (err) {
    console.log("❌ UPDATE ORDER STATUS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
