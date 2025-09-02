const express = require("express");

const route = express.Router();

const {addtocart , getcart , removeitems} = require("../controllers/cartcontroller") ; 

route.post("/add" , addtocart);
route.get("/get/:userId" , getcart);
route.delete("/remove/:productId" , removeitems);

// module.exports = {addtocart , getcart , removeitems}

module.exports = route ; 