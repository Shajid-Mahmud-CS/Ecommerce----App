const ProductSchema = require('../models/AdminProductUpload');
const bucket = require('../config/firebaseconfig');
const CommentSchema = require('../models/CommentModel');

const { v4: uuidv4 } = require("uuid");
const mongoose = require("mongoose");
const fs = require("fs");

exports.UploadProductFromAdmin = async (req, res) => {

    try {
        const { name, category, oldprice, newprice, description, stok, popular, latest } = req.body;
        const productid = uuidv4();

        if (!req.file) {
            return res.status(400).json({ error: "Image File is required !" });
        }
        const Product = mongoose.model(category, ProductSchema, category);
        const Comment = mongoose.model("Comment", CommentSchema, "comment");
        await Comment.create({ productid: productid });

        const imageFile = req.file;
        const filepath = `products/${productid}_${imageFile.originalname}`;
        const storageFile = bucket.file(filepath);
        await storageFile.save(fs.readFileSync(imageFile.path), {
            metadata: { contentType: imageFile.mimetype },
        });
        const imageUrl = `https://firebasestorage.googleapis.com/v0/b/${process.env.FIREBASE_STORAGE_BUCKET}/o/${encodeURIComponent(filepath)}?alt=media`;


        //CATEGORYCAL DATA UPLOAD
        const newproduct = new Product({
            productid,
            name,
            category,
            imageUrl,
            newprice,
            oldprice,
            stok: parseInt(stok),
            description,

        });
        await newproduct.save();


        if (popular === "true" && latest === "false") {
            const Popularproduct = mongoose.model("Popularproduct", ProductSchema, "popularproduct");
            const pproduct = new Popularproduct({
                productid,
                name,
                category,
                imageUrl,
                newprice,
                oldprice,
                stok: parseInt(stok),
                description,
            });
            await pproduct.save();
        }
        else if (latest === "true" && popular === "false") {
            const Latestproduct = mongoose.model("Latestproduct", ProductSchema, "latestproduct");
            const pproduct = new Latestproduct({
                productid,
                name,
                category,
                imageUrl,
                newprice,
                oldprice,
                stok: parseInt(stok),
                description,
            });
            await pproduct.save();
        }
        else if (latest === "true" && popular === "true") {
            const Popularproduct = mongoose.model("Popularproduct", ProductSchema, "popularproduct");
            const Popularproduct_1 = mongoose.model("Popularproduct_1", ProductSchema, "latestproduct");

            const pproduct = new Popularproduct({
                productid,
                name,
                category,
                imageUrl,
                newprice,
                oldprice,
                stok: parseInt(stok),
                description,
            });
            await pproduct.save();
            const pproduct1 = new Popularproduct_1({
                productid,
                name,
                category,
                imageUrl,
                newprice,
                oldprice,
                stok: parseInt(stok),
                description,
            });
            await pproduct1.save();
        }

        //AFTER UPLOADING FILE ,FILE WILL BE REMOVED

        fs.unlinkSync(imageFile.path);
        res.status(200).json({ product: newproduct });

    } catch (error) {

        res.status(500).json({ error: "Server error", details: error.message });
    }
}
