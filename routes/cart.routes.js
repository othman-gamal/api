const express = require("express");
const router = express.Router();
const {
  addToCart,
  getCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
} = require("../controllers/cart.controller");

const { protect } = require("../middlewares/auth.middleware");

router.post("/", protect, addToCart);
router.get("/", protect, getCart);
router.put("/:id", protect, updateCartItem);
router.delete("/:id", protect, deleteCartItem);
router.delete("/", protect, clearCart);

module.exports = router;
