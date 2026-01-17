const mongoose=require('mongoose');
const empSchema=require('../schema/empSchema');
const empModel=mongoose.model('employee',empSchema,'employee');
module.exports=empModel;