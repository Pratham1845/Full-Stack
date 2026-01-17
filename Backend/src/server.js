const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const empModel=require('./models/empModel');
const adminModel=require('./models/adminModel');
const app=express();
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/management').then(()=>{
    console.log("__Connected__");
});
app.post("/",async (req,res)=>{
    const empData=await empModel.findOne({email:req.body.email,password:req.body.password});
    const adminData=await adminModel.findOne({email:req.body.email,password:req.body.password});
    if(empData){
        console.log(req.body);
        res.status(200).json({data: empData, role: "employee", message:"success" });
    }
    else if(adminData){
        const employees=await empModel.find();
        console.log(req.body);
        res.status(200).json({data: adminData,employees: employees, role: "admin", message:"success" });
    }
    else{
        res.status(401).json({message:"Invalid Credentials"});
    }
});
app.post("/createTask",async (req,res)=>{
    const {assignTo,task}=req.body;
    const empData=await empModel.findOne({firstName:{$regex:assignTo, $options: "i"}  });
    if(empData){
        empData.tasks.push(task);
        empData.taskSummary.newTask+=1;
        await empData.save();
        const employees=await empModel.find();
        const adminData=await adminModel.findOne();
        res.status(200).json({role: "admin", data:adminData, employees: employees,message:"Task Created Successfully"});
    }
    else{
        res.status(404).json({message:"Employee Not Found"});
    }
});
app.put("/update",async (req,res)=>{
    const updatedData=req.body;
    const empData=await empModel.findOne({id:updatedData.id});
    if(empData){
        empData.tasks=updatedData.tasks;
        empData.taskSummary=updatedData.taskSummary;
        await empData.save();
        res.status(200).json({message:"Task Updated Successfully"});
    }
    else{
        res.status(404).json({message:"Employee Not Found"});
    }
});
app.listen(3200,()=>{
    console.log("Server is running on port 3200");
});