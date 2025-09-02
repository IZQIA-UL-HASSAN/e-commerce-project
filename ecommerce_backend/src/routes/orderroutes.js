const express = require("express");
const { createOrder, getUserOrders } = require("../controllers/ordercontroller");
const authmiddleware = require("../middleware/authmiddleware");

const router = express.Router();

router.post("/checkout", authmiddleware, createOrder);
router.get("/myorders", authmiddleware, getUserOrders);

module.exports = router;
