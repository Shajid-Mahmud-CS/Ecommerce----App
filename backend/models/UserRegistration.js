const mongoose = require("mongoose");
const UserDetailsSchema = new mongoose.Schema(
    {
        userid:{type: String, unique:true ,required:true},
        name:{type:String, required:true},
        imageUrl: {type:String, required:true},
        phone:{type: String, unique:true ,required:true},
        email:{type: String, unique:true ,required:true},
        age:{type: Number,required:true},
        dob:{type: String, required:true},
        gender:{type: String, required:true},
        password:{type:String, required:true},
        location:{type:String, required:true},
    },
    
);
module.exports= UserDetailsSchema;