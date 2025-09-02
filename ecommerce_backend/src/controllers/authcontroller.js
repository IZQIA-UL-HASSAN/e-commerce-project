const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const signup = async (req , res)=>{
    const {name , email , password} =req.body;

    try{
        const exist = await User.findOne({email});
        if(exist){
        return    res.status(400).json({message:"user already exist "})
        }
    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(password , salt);

console.log("REQ.BODY:", req.body);
console.log("Plain password:", password);
console.log("Hashed password:", hashpassword);
console.log("Creating user with:", { name, email, password});

const user = await User.create({name , email , password });
res.status(201).json({
    _id : user._id,
    name : user.name,
    email : user.email,
    message : "user is registered"
});
}catch(error){
    console.log(error.message)
    res.status(500).json({ message: "ther is an error" });

}
};

const login = async (req , res)=>{
    const {email , password} = req.body ;
    try{
        const user = await User.findOne({email});
        if(!user)
            return res.status(400).json({message:"invalid credentials"})

        const ismatch = await bcrypt.compare(password , user.password);
        
        if(!ismatch){
return res.status(200).json({message:"wrong credentials"})
        }
            

        const token = jwt.sign(//this the token that we gave to the user when they login
            {userId: user._id},
            process.env.JWT_SECRET,
            { expiresIn:"1d"}
        );
        res.status(200).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            "token" : token,
            message : "user logged in successfully"
        });
    }catch(error){
        console.log("erroe encountered");
        res.status(500).json({message :"wrong credentials"})
    }
}

module.exports = {signup , login};
