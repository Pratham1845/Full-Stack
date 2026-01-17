const mongoose=require('mongoose');
const adminSchema=require('../schema/adminSchema');
const adminModel=mongoose.model('admin',adminSchema,'admin');
module.exports=adminModel;