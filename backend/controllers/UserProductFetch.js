const fs = require('fs');
const mongoose = require('mongoose');
const ProductSchema = require('../models/AdminProductUpload');

//CATEGORY  WISE PRODUCT SHOWING
exports.GetCategoryProduct=(async(req,res)=>{
    const brand = req.params.brandproduct.replace("product", "");
    try {
        const Product = mongoose.model(brand,ProductSchema,brand);
        const product= await Product.find();
        res.status(200).json(product);
        
    } catch (error) {
        res.status(500).json({message:"Server Error"});
    }

});


//SINGLE PRODUCT INFORMATION FETCHING:

exports.GetSingleProductInfo=(async(req,res)=>{
    const category = req.params.category;
    const ProductId = req.params.productid;
    try {
        const Product = mongoose.model(category,ProductSchema,category);
        const product= await Product.findOne({productid:ProductId});
        if(product){
        res.status(200).json(product);
        }
        else{
            res.status(404).json({message:"product not found"});
        }
        
    } catch (error) {
        res.status(500).json({message:"Server Error"});
    }

});

