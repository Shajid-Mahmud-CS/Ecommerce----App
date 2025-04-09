const Banner_Schema = require('../models/AdminBannerUpload');
const fs = require('fs');
const mongoose = require('mongoose');
const ProductSchema = require('../models/AdminProductUpload');

//HOME FIRST BANNER
exports.GetFirstBanner = (async (req, res) => {
    try {
        const Banner = mongoose.model("popularbanner", Banner_Schema, "popularbanner");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});
//HOME NIKE BANNER
exports.GetNikeBanner = (async (req, res) => {
    try {
        const Banner = mongoose.model("nikebanner", Banner_Schema, "nikebanner");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});
//GET CATEGORY BANNER ADDIDAS
exports.GetAddidasBanner = (async (req, res) => {
    try {
        const Banner = mongoose.model("addidasbanner", Banner_Schema, "addidasbanner");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});

//GET CATEGORY BANNER PUMA
exports.GetPumaBanner = (async (req, res) => {
    try {
        const Banner = mongoose.model("pumabanner", Banner_Schema, "pumabanner");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});

//GET SECOND BANNER
exports.GetSecondBanner = (async (req, res) => {
    try {
        const Banner = mongoose.model("newbanner", Banner_Schema, "newbanner");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});
//POPULAR PRODUCT FETCH
exports.GetPopularProduct = (async (req, res) => {
    try {
        const Banner = mongoose.model("popularproduct", ProductSchema, "popularproduct");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});
//LATEST PRODUCT FETCH
exports.GetLatestProduct = (async (req, res) => {
    try {
        const Banner = mongoose.model("latestproduct", ProductSchema, "latestproduct");
        const banner = await Banner.find();
        res.status(200).json(banner);


    } catch (error) {
        res.status(500).json({ message: error });
    }

});


