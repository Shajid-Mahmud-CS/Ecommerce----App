const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema(
    {
        productid:{type: String, unique:true ,required:true},
        name: String,
        imageUrl:String,
        category:String,
        oldprice:Number,
        newprice:Number,
        description:{type: String, require:true},
        stok:{type:Number, require:true, min:0},
    },
    
);
module.exports=ProductSchema;