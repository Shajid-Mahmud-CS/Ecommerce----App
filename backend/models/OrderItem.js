const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userid: {
    type: String,
    required: true
  },
  product: {
    productid:{
        type: String,
        required: true
    },
    name: {
      type: String,
      required: true
    },
    newprice: {
      type: Number,
      required: true
    },
    oldprice: {
        type: Number,
        required: true
      },
    imageUrl: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  category:String,
  n: {
    type: Number,
    required: true,
  
  },
  sizes: {
    type: String,
    required: true
  },
  orderDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = orderSchema ;
