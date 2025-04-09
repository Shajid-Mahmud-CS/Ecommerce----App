const mongoose = require("mongoose");
const ProductSchema = require("../models/AdminProductUpload");
exports.ProductStokUpdater = async (req, res) => {
    const { quantity } = req.body;
    const ID = req.params.productid;
    const category = req.params.category;
    const Product = mongoose.model(category, ProductSchema, category);



    try {
        const product = await Product.findOne({ productid: ID });

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (product.stok < parseInt(quantity)) {
            return res.status(400).json({ message: "Not enough stock available" });
        }

        const updatedProduct = await Product.findOneAndUpdate(
            { productid: ID },
            { $inc: { stok: - parseInt(quantity) } }, 
            { new: true } 
        );

        res.status(200).json({ message: "Stock updated", updatedStock: updatedProduct.stok });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}