const mongoose = require("mongoose");
const CommentSchema = require('../models/CommentModel');

//COMMENT FROM USER 
exports.addComments = async (req, res) => {
  const { productid } = req.params;
  const { userid, imageUrl, text, username } = req.body;
  console.log(userid);
  console.log(text);
  console.log(username);
  const oomment = mongoose.model("Comment", CommentSchema, "comment");
  let commentDoc = await oomment.findOne({ productid });
  try {

    commentDoc.comments.push({ userid, username, imageUrl, text });
    commentDoc.ncom += 1;
    console.log("ok")
    await commentDoc.save();
    res.status(200).json(commentDoc.comments);
  }
  catch (error) {

  }
}
//SEE COMMENTS OF USER
exports.getComments = async (req, res) => {
  const { productid } = req.params;
  const { userid, imageUrl, text, username } = req.body;

  const oomment = mongoose.model("Comment", CommentSchema, "comment");
  let commentDoc = await oomment.findOne({ productid });
  try {
    let commentDoc = await oomment.findOne({ productid });
    res.status(200).json(commentDoc);
  }
  catch (error) {
    res.status(404).json(error);
  }
}
//USER REACTS COMMENTS
exports.reactComments = async (req, res) => {
  const { productid } = req.params;
  const { userid, commentTimestamp, action } = req.body;
  const oomment = mongoose.model("Comment", CommentSchema, "comment");
  let commentDoc = await oomment.findOne({ productid });
  let reactcom = commentDoc.comments.find(comment => new Date(comment.timestamp).getTime() === new Date(commentTimestamp).getTime());
  try {
    if (action === 'like') {
      if (!reactcom.reactedby.includes(userid))
        reactcom.react += 1;
      reactcom.reactedby.push(userid);
    }
    else if (action === 'unlike') {
      if (reactcom.reactedby.includes(userid)) {
        reactcom.react -= 1;
        reactcom.reactedby = reactcom.reactedby.filter(id => id !== userid);
      }

    }

    console.log("ok")
    await commentDoc.save();
    res.status(200).json(commentDoc.comments);
  }
  catch (error) {

  }
}