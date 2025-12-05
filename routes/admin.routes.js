const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getAllOrders,
  getAllProducts,
  updateOrderStatus,
} = require("../controllers/admin.controller");

const { protect, admin } = require("../middlewares/auth.middleware");

// All routes require admin role
router.get("/users", protect, admin, getAllUsers);
router.get("/orders", protect, admin, getAllOrders);
router.get("/products", protect, admin, getAllProducts);
router.put("/orders/:id", protect, admin, updateOrderStatus);

module.exports = router;
