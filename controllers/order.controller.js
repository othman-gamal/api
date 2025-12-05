const Order = require("../models/Order");
const CartItem = require("../models/Cart");
const Product = require("../models/Product");

// Create order from cart
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { addressId } = req.body;

    const cartItems = await CartItem.find({ user: userId }).populate("product");

    if (!cartItems.length)
      return res.status(400).json({ message: "Cart is empty" });

    const items = cartItems.map((item) => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    }));

    const totalAmount = items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );

    const order = await Order.create({
      user: userId,
      items,
      totalAmount,
      address: addressId,
    });

    // Clear user's cart
    await CartItem.deleteMany({ user: userId });

    res.status(201).json(order);
  } catch (err) {
    console.log("❌ CREATE ORDER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all orders of user
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product")
      .populate("address");
    res.status(200).json(orders);
  } catch (err) {
    console.log("❌ GET ORDERS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get specific order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.product")
      .populate("address");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (err) {
    console.log("❌ GET ORDER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
