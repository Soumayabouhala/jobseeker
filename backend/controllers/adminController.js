const admin=require("../models/adminModel")
const bcrypt=require('bcrypt')
const createAdmin=async(req,res)=>{
    try{
        const {nom,prenom,email,adress,password}=req.body
        const newAdmin=new admin(req.body)
        await newAdmin.save()
        res.status(201).json({message:'admin est creer',success:true,data:newAdmin})
    }
    catch(error){
        res.status(500).json({ success:false,message:error.message})
    }

}
const getAllAdmin = async(req,res)=>{
    try{
        const admins =await admin.find()
        res.status(200).json({success:true,data:admins})
    }
    catch(error){
        res.status(500).json({success:false,message:error.message})
    }
}
const getAdminById=async(req,res)=>{
    try{
        const Admin= await admin.findById(req.params.id)
        if(!Admin){
            res.status(404).json({message:"admin non trover"})
        }
        res.status(200).json({message:"admin trouver",success:true,data:Admin})
    }
    catch(error){
        res.status(500).json({success:false,message:error.message})
    }
   
}
const deletAdmin=async(req,res)=>{
    try{
        const deleted=await admin.findByIdAndDelete(req.params.id)
        if(!deleted)
            return res.status(404).json({success:false,message:"admin non trouver"})
        return res.status(200).json({success:true,message:"admin supprimer"})
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}
const updateAdmin=async(req,res)=>{
    try{
    if (req.body.password) {
          req.body.password = await bcrypt.hash(req.body.password, 10)
        }
    const update=await admin.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'admin non trouver',success:false})
    }
    return res.status(200).json({success:true,data:update,message:"update successfly"})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createAdmin,getAllAdmin,getAdminById,updateAdmin,deletAdmin}
