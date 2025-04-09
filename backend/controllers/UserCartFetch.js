const fs = require('fs');
const CartSchema = require('../models/CartModel');
const mongoose = require('mongoose');
exports.UserCartListFetch=async(req,res)=>{
     const id = req.params.userid;
     const OrderList = mongoose.model("CartList", CartSchema, "cart");
     try {
        const orderData = await OrderList.find({userid:id});
        res.status(200).json(orderData);
     } catch (error) {
        console.log("error placing order")
        res.status(500).json(error);
     }
      
}