const mongoose = require("mongoose");
const CommentSchema = new mongoose.Schema(
    {
          productid: {
            type: String,
            required: true,
            unique: true
          },
          comments: [
            {
             
              userid: String,
              username: String,
              imageUrl:String,
              text: String,
              react:{type:Number, min:0,default: 0 },
              timestamp: { type: Date, default: Date.now },
              reactedby:[]
            }
          ],
        
        ncom:{type:Number, min:0,default: 0 },
        
    },
    
);
module.exports=CommentSchema;