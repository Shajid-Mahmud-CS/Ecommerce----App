const express = require ("express");
const multer = require("multer");
const Adminrouter = express.Router();
const { UploadProductFromAdmin } = require("../controllers/adminProductUp");
const {UploadBannerFromAdmin} = require("../controllers/adminBannerUp");


const upload = multer({dest: "uploads/"});

//ADMIN UPLOAD PRODUCT

Adminrouter.post("/upload",upload.single("image"),UploadProductFromAdmin);


//ADMIN UPLOAD BANNERS

Adminrouter.post('/uploadbanner', upload.single("image"),UploadBannerFromAdmin );

module.exports=Adminrouter;

