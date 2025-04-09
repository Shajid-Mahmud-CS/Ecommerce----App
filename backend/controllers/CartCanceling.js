const orderSchema = require("../models/OrderItem");
const bucket = require('../config/firebaseconfig');
const { v4: uuidv4 } = require("uuid");
const mongoose = require("mongoose");
const fs = require("fs");
const ProductSchema = require("../models/AdminProductUpload");
const CartSchema = require("../models/CartModel");

exports.cancelCart = async (req, res) => {
   const CartList = mongoose.model("CartList", CartSchema, "cart");

   try {
      const { _id } = req.params;
      const cart = await CartList.findById(_id);

      const category = cart.category;
      const ID = cart.product.productid;

      const deletOrder = await CartList.findByIdAndDelete(_id);
      if (!deletOrder) {
         res.status(404).json("Order not found");
      }
      res.status(200).json("Order Deleted Successfully");
   } catch (error) {
      console.log("error deleting order")
      res.status(500).json(error);
   }


}