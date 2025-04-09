const orderSchema = require("../models/OrderItem");
const bucket = require('../config/firebaseconfig');
const {v4:uuidv4} = require("uuid");
const mongoose = require("mongoose");
const fs= require("fs");

exports.UploadOrderToDb =async(req,res)=>{
     const OrderList = mongoose.model("OrderList", orderSchema, "order");
     try {
        const orderData = req.body;
        const newOrder = new OrderList(orderData);
        await newOrder.save();
        res.status(200).json(newOrder);
     } catch (error) {
        console.log("error placing order")
        res.status(500).json(error);
     }

      
}