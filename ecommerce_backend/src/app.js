const express = require("express");
const cors = require("cors");
const route = require("./routes/authroutes");
const authmiddleware = require("./middlewares/authmiddleware");

const app = express();

// Middleware
app.use(cors()); // allow frontend to talk to backend
app.use(express.json()); // parse JSON body

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/auth", route); 

module.exports = app;


const productroutes = require("./routes/productroutes");

app.use("/api/products" , productroutes)

//cart routers

const cartroutes = require("./routes/cartroute")

app.use("/api/cart" , cartroutes);

app.get("/api/testmid", authmiddleware, (req, res) => {
    res.json({ message: "Auth middleware working!", user: req.user });
});