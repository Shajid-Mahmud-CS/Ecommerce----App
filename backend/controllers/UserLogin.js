const UserDetailsSchema = require("../models/UserRegistration");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();


exports.UserLoginToApp = (async (req,  res)=>{

    const {email, password} = req.body;
    const usermodel = mongoose.model("usermodel",UserDetailsSchema, "users");
    try {

        const userLogin = await usermodel.findOne({email});
        if(!userLogin){
            return res.status(404).json({msg:"User Not Found !!"});
        }
        const isMatch = await bcrypt.compare(password, userLogin.password);
        if(!isMatch){
            return res.status(404).json({msg:"Invalid Credientals !!"});
        }

        const payload = {
            userid: userLogin.userid,
            name:userLogin.name,
            imageUrl: userLogin.imageUrl,
            phone:userLogin.phone,
            email:userLogin.email,
            age:userLogin.age,
            dob:userLogin.dob,
            gender:userLogin.gender,
            password:userLogin.password,
            location:userLogin.location,
        }
       
       const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn:"2d"}) ;
       res.status(200).json(userLogin);

        
    } catch (error) {
        res.status(500).json({msg:error});
    }
})