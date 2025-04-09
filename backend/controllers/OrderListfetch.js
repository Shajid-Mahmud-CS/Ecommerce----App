const orderSchema = require("../models/OrderItem");
const bucket = require('../config/firebaseconfig');
const {v4:uuidv4} = require("uuid");
const mongoose = require("mongoose");
const fs= require("fs");

exports.UserOrderListFetch=async(req,res)=>{
     const id = req.params.userid;
     const OrderList = mongoose.model("OrderList", orderSchema, "order");
     try {
        const orderData = await OrderList.find({userid:id});
        res.status(200).json(orderData);
     } catch (error) {
        console.log("error placing order")
        res.status(500).json(error);
     }

      
}