const mongoose = require("mongoose");
const Banner_Schema = new mongoose.Schema({
    imageid:{type: String, unique:true},
    imageUrl:String,
});
module.exports = Banner_Schema;