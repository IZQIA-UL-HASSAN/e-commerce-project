const Order = require("../models/orderModel");
const Product = require("../models/productModel");

// Create new order
const createOrder = async (req, res) => {
    try {
        const { products, shippingAddress, paymentMethod } = req.body;

        if (!products || products.length === 0) {
            return res.status(400).json({ message: "No products in the order" });
        }

        // Calculate total price
        let totalPrice = 0;
        for (let item of products) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }
            totalPrice += product.price * item.quantity;
        }

        const order = new Order({
            user: req.user._id,
            products,
            totalPrice,
            shippingAddress,
            paymentMethod,
        });

        await order.save();

        res.status(201).json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong", error });
    }
};

// Get orders for a user
const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).populate("products.product");
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error });
    }
};

module.exports = { createOrder, getUserOrders };
