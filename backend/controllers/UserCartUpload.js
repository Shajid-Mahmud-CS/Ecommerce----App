const CartSchema = require("../models/CartModel");
const bucket = require('../config/firebaseconfig');
const {v4:uuidv4} = require("uuid");
const mongoose = require("mongoose");
const fs= require("fs");

exports.UploadCartToDb =async(req,res)=>{
     const CartList = mongoose.model("CartList", CartSchema, "cart");
     try {
        const orderData = req.body;
        const newOrder = new CartList(orderData);
        await newOrder.save();
        res.status(200).json(newOrder);
     } catch (error) {
        console.log("error placing order")
        res.status(500).json(error);
     }

      
}