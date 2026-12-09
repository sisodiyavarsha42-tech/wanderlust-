const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const user=require("../models/user.js");
const reviewSchema=new Schema({
    comment:String,
    rating:{
        type:Number,
        min:1,
        max:5
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    auther:{
        type:Schema.Types.ObjectId,
        ref:user,
    }
});
module.exports=mongoose.model("Review",reviewSchema);