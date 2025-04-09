const orderSchema = require("../models/OrderItem");
const bucket = require('../config/firebaseconfig');
const { v4: uuidv4 } = require("uuid");
const mongoose = require("mongoose");
const fs = require("fs");
const ProductSchema = require("../models/AdminProductUpload");

exports.cancelOrder = async (req, res) => {
    const OrderList = mongoose.model("OrderList", orderSchema, "order");

    try {
        const { _id } = req.params;
        const order = await OrderList.findById(_id);

        const category = order.category;
        const ID = order.product.productid;
        const quantity = order.n;

        const Product = mongoose.model(category, ProductSchema, category);
        const updatedProduct = await Product.findOneAndUpdate(
            { productid: ID },
            { $inc: { stok: parseInt(quantity) } },
            { new: true }
        );
        const deletOrder = await OrderList.findByIdAndDelete(_id);
        if (!deletOrder) {
            res.status(404).json("Order not found");
        }
        res.status(200).json("Order Deleted Successfully");
    } catch (error) {
        console.log("error deleting order")
        res.status(500).json(error);
    }


}