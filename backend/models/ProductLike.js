const mongoose = require("mongoose");
const ProductLikeSchema = new mongoose.Schema(
    {
         productid: {
            type: String,
            required: true,
            unique: true
          },
         liked: {type:Number, min:0,default: 0 },
         likeduser:[],
  
    },   
);
module.exports=ProductLikeSchema;