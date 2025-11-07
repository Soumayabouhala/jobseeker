const test = require('../models/testModel')
const createTest=async(req,res)=>{
    try {    
        const newTest=new test(req.body)
        const savedTest=await newTest.save()
        return res.status(201).json({success:true,message:"test cree",data:savedTest})
    } catch (error) {
        return res.status(500).json({message:'test non cree', success:false,error:error.message})
    }
}
const getAllTest=async(req,res)=>{
    try {
        const tests=await test.find()
        return res.status(200).json({success:true,message:"tests affiches",data:tests})
    } catch (error) {
        return res.status(500).json({success:false,error:error.message})
    }
}
const getTestById=async(req,res)=>{
    try {
        const Test=await test.findById(req.params.id)
        if(!Test){
            return res.status(400).json({message:"test non trouver"})
        }
        return res.status(200).json({message:"test trouver",success:true,data:Test})
    } catch (error) {
        return res.status(500).json({success:false,error:err.message})
    }
}
const deletTest=async(req,res)=>{
    try {
        const delet=await test.findByIdAndDelete(req.params.id)
        if(!delet){
            return res.status(404).json({success:false,message:"test non trouve"})
        }
        return res.status(200).json({success:true,message: "test supprime"})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateTest=async(req,res)=>{
    try{
    const Test=await test.findById(req.params.id)
        if(!Test){
            return res.status(404).json({success:false,message:"test non trouver",data:null})
        }
        const update=await test.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'test non trouver',success:false})
    }
    return res.status(200).json({success:true,message:"test trouver",data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createTest,getAllTest,getTestById,deletTest,updateTest}
