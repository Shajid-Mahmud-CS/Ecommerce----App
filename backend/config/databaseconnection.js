const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");

const ConnectDb=async()=>{
   await mongoose. connect( process.env.MONGO_URI,{
        useNewUrlParser: true,
        useUnifiedTopology:true,
    })
    .then(()=>console.log(" MongoDB Connected to ecommerce database"))
    .catch((err)=>console.log(" MongoDB Error:", err));
}
module.exports = ConnectDb;