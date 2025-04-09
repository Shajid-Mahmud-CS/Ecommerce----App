const UserDetailsSchema = require('../models/UserRegistration');
const bucket = require('../config/firebaseconfig');
const {v4:uuidv4} = require("uuid");
const mongoose = require("mongoose");
const fs= require("fs");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")  ;




exports. UserRegistrationUpload= async(req, res)=>{
     try {

        const {name,phone,email,age,dob,gender,password,location} = req.body;
        const userid = uuidv4();

        if(!req.file){
            return res.status(400).json({error:"Image file is require"});
        }

        const usermodel = mongoose.model("usermodel",UserDetailsSchema, "users");

        //EXISTS USER
        const existingUser = await mongoose.model("usermodel",UserDetailsSchema, "users").findOne({email});

        if(existingUser){
            console.log("Email is Already registered");
        }

        //ELSE BLOCK
        const imageFile = req.file;
        const filepath =`users/${userid}_${imageFile.originalname}`;
        const storageFile = bucket.file(filepath);
        
        await storageFile.save(fs.readFileSync(imageFile.path),{
            metadata:{contentType:imageFile.mimetype},
        });
        const imageUrl = `https://firebasestorage.googleapis.com/v0/b/${process.env.FIREBASE_STORAGE_BUCKET}/o/${encodeURIComponent(filepath)}?alt=media`;

        //USER INFO REGISTERED WITH HASH PASSWORD

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new usermodel({
                userid,
                name,
                imageUrl,
                phone,
                email,
                age,
                dob,
                gender,
                password:hashedPassword,
                location,
        });
        await newUser.save();


      
            console.log("Registration Successful");
            fs.unlinkSync(imageFile.path);
            res.status(200).json({users:newUser});
            
      
     } catch (error) {
        
        res.status(500).json({error:"Server error", details:error.message});
     }
}