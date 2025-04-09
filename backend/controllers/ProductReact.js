const mongoose = require("mongoose");
const ProductLikeSchema = require('../models/ProductLike');

exports.UserLikeProduct = async (req, res) => {
  const ProductReact = mongoose.model("ProductReact", ProductLikeSchema, "ProductReaction");
  const { userid, productid, action } = req.body;

  
    let reaction = await ProductReact.findOne({ productid });

    if (!reaction) {
      reaction = new ProductReact({
        productid,
        liked: 0,
        likeduser: [],
      });
      await reaction.save();
    }
   try{
    if (action === 'yes') {
      if (!reaction.likeduser.includes(userid)) {
        reaction.liked += 1;
        reaction.likeduser.push(userid);
      }
    } else if (action === 'no' && reaction.liked > 0) {
      if (reaction.likeduser.includes(userid)) {
        reaction.liked -= 1;
        reaction.likeduser = reaction.likeduser.filter(id => id !== userid);
      }
    }

    await reaction.save();
    res.status(200).json(reaction);

  } catch (error) {
    console.error("Error in UserLikeProduct:", error);
    res.status(500).json({ error: "Server Error" });
  }
};


exports.UserFetchReact=async(req,res)=>{
  const {productid, userid} = req.params;
  const ProductReact = mongoose.model("ProductReact", ProductLikeSchema, "ProductReaction");
  try {
    const result = await ProductReact.findOne({productid});
    if(result)
    {
      if(result.likeduser.includes(userid))
      {
        res.status(200).json(true);
      }
      else
      {
        res.status(200).json(false);
      }
    }
    else{
      res.status(404).json(false);
    }
  } catch (error) {
    res.status(500).json(error);
  }
}
