const express = require("express");
const route = express.Router();

const {addproduct , getproducts , getproductbyid , updateproduct , deleteproduct} = require("../controllers/productcontroller");

// Create product
route.post("/", addproduct);

// Get all products
route.get("/", getproducts);

// Get product by ID
route.get("/:id", getproductbyid);

// Update product by ID
route.put("/:id", updateproduct);

// Delete product by ID
route.delete("/:id", deleteproduct);


module.exports = route;