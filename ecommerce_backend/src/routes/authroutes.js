const express = require("express");
const router = express.Router();
const User = require("../models/user");
// const authMiddleware = require("../middleware/authMiddleware");

const {signup , login} = require("../controllers/authcontroller");
const authmiddleware = require("../middlewares/authmiddleware");



router.post("/signup" , signup);
router.post("/login" , login);


// router.get("/profile" , authmiddleware ,async(req , res)=>{
//    res.json({
//     message: "Welcome to your profile",
//     user: req.user   // user info from middleware
//   });
// })

router.post("/logout" , (req , res)=>{
  res.json({message:"user logged out successfully"});

})
module.exports = router;