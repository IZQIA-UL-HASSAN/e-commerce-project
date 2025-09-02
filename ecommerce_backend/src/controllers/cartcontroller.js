const cart = require("../models/cart");

//adding product to cart

const addtocart = async(req , res)=>{
    try{
        const{userId , productId , quantity} = req.body;
        let Cart = await cart.findOne({user : userId});
        if(!Cart){
Cart = new cart({user : userId , items : []});
        }
        //chack if product already exist 
        const itemindex =   Cart.items.findIndex((item)=> item.product.toString() === productId);
        if(itemindex > -1){
            Cart.items[itemindex].quantity += quantity;
        }else{
            Cart.items.push({product : productId , quantity})
        }
        await Cart.save();
        res.json({message : "items added to cart" , cart})
    }catch(error){
        res.status(500).json({message : error.message})
    }
}

//get cart by user id

const getcart = async(req  ,res)=>{
    try{
const Cart = await cart.findOne({user : req.params.userId}).populate("items.product");
if(!Cart){
    return res.status(400).json({message:"cart not found"});
 
}
res.json(Cart);
    }catch(error){
        res.status(400).json({message : "error fetching cart" , error:error.message})
    }
}

//remove items from cart

const removeitems = async(req , res)=>{
    try {
    const { userId, productId } = req.body;

    let Cart = await cart.findOne({ user: userId });
    if (!Cart) return res.status(404).json({ message: "Cart not found" });

    Cart.items = Cart.items.filter((item) => item.product.toString() !== productId);
    await Cart.save();

    res.json({ message: "Item removed from cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Error removing item", error: error.message });
  }
};

module.exports = {addtocart , getcart , removeitems} ;