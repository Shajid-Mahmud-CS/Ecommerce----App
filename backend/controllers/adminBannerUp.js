const Banner_Schema = require('../models/AdminBannerUpload');
const bucket = require('../config/firebaseconfig');

const { v4: uuidv4 } = require("uuid");
const mongoose = require("mongoose");
const fs = require("fs");


exports.UploadBannerFromAdmin = async (req, res) => {
    try {
        const { nikebanner, pumabanner, addidasbanner, newcollectionbanner, popularbanner } = req.body;
        const imageid = uuidv4();
        if (!req.file) {
            return res.status(400).json({ error: "Image File is required !" });
        }
        const imageFile = req.file;
        const filepath = `banners/${imageid}_${imageFile.originalname}`;
        const storageFile = bucket.file(filepath);
        await storageFile.save(fs.readFileSync(imageFile.path), {
            metadata: { contentType: imageFile.mimetype },
        });
        const imageUrl = `https://firebasestorage.googleapis.com/v0/b/${process.env.FIREBASE_STORAGE_BUCKET}/o/${encodeURIComponent(filepath)}?alt=media`;

        let collectionName = "";
        if (popularbanner === "true") { collectionName = "popularbanner"; }
        else if (pumabanner === "true") { collectionName = "pumabanner"; }
        else if (nikebanner === "true") { collectionName = "nikebanner"; }
        else if (addidasbanner === "true") { collectionName = "addidasbanner"; }
        else if (newcollectionbanner === "true") { collectionName = "newbanner"; }
        else { collectionName = "" }

        if (collectionName) {

            const BannerModel = mongoose.model(collectionName, Banner_Schema, collectionName);
            const newBanner = new BannerModel({ imageid, imageUrl });
            await newBanner.save();
            collectionName = "";

        } else {
            console.log(" No banner category selected!");
            res.status(202).json({ message: "Upload Unsuccessful! No banner category selected." });
        }

        fs.unlinkSync(imageFile.path);
        res.status(200).json({ message: "Upload Successful!", imageUrl });


    } catch (error) {
        res.status(500).json({ error: "Server error", details: error.message });
    }
}