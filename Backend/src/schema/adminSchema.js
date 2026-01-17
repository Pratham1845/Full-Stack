const mongoose=require('mongoose');
const adminSchema=mongoose.Schema({
    id:Number,
    firstName:String,
    email:String,
    password:String
});
module.exports=adminSchema;