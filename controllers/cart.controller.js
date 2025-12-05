const CartItem = require("../models/Cart");

// Add product to cart
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { product, quantity } = req.body;

    let item = await CartItem.findOne({ user: userId, product });

    if (item) {
      // If item exists, update quantity
      item.quantity += quantity || 1;
      await item.save();
    } else {
      // Else create new cart item
      item = await CartItem.create({
        user: userId,
        product,
        quantity: quantity || 1,
      });
    }

    res.status(201).json(item);
  } catch (err) {
    console.log("❌ ADD TO CART ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all cart items
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await CartItem.find({ user: userId }).populate("product");
    res.status(200).json(cart);
  } catch (err) {
    console.log("❌ GET CART ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update quantity
exports.updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const item = await CartItem.findByIdAndUpdate(
      id,
      { quantity },
      { new: true }
    );

    res.status(200).json(item);
  } catch (err) {
    console.log("❌ UPDATE CART ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete cart item
exports.deleteCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    await CartItem.findByIdAndDelete(id);
    res.status(200).json({ message: "Cart item deleted" });
  } catch (err) {
    console.log("❌ DELETE CART ITEM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Clear all cart
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.id;
    await CartItem.deleteMany({ user: userId });
    res.status(200).json({ message: "Cart cleared" });
  } catch (err) {
    console.log("❌ CLEAR CART ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
