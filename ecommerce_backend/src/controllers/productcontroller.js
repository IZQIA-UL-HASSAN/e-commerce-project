const Product = require("../models/product");

const addproduct = async (req, res) => {
    try{
    const product  = new Product(req.body);

    await product.save();
    
    res.status(201).json({message:"product added successfully", product});

}catch(error){
    console.error(error)
    res.status(400).json({ error:error.message});
}
};


//get all products

const getproducts = async (req , res)=>{
    try{
        const products = await Product.find();
        res.json(products)
    }catch(error){
        res.status(500).json({message:"ther is an error "});
    }
};

//get single product by id 

const getproductbyid  = async(req ,res)=>{
    try{
        const product = await Product.findById(req.params.id);
        if(!product)
            return res.status(404).json({message:"product not found"});
        res.json(product);
    }catch(error){
        res.status(500).json({message:"there is an error"});

    }
};

//update product by id 

const updateproduct = async (req , res)=>{
    try{
        const product = await Product.findByIdAndUpdate(req.params.id , req.body , {new : true});
        if(!product)
           return  res.status(500).json({message :"product not found"})
        res.json({message :"product updated successfullt"});

    }catch(error){
        res.status(500).json({message:"threr is an errror"});
    }
};

//delete product

const deleteproduct = async (req , res)=>{
    try{
        const product = await Product.findByIdAndDelete(req.params.id );

        if(!product)
            return res.status(404).json({message:"product not found"});
        res.json({message : "product deleted successfully"});
    }catch(error){
        res.status(500).json({message:"ther is an error"})
    }
};
module.exports = {addproduct , getproducts , getproductbyid , updateproduct , deleteproduct};