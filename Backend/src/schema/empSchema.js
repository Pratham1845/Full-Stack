const mongoose=require('mongoose');
const empSchema=mongoose.Schema({
    id:Number,
    firstName:String,
    email:String,
    password:String,
    tasks:Array,
    taskSummary:{
        newTask:Number,
        completed:Number,
        failed:Number,
        active:Number
    }
});
module.exports=empSchema;