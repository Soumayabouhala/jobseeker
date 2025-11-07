const categorieDoffre = require('../models/categorieDoffreModel')
const createcategorieDoffre=async(req,res)=>{
    try{
        const {nom,description}=req.body
        const newCategorie=new categorieDoffre({nom,description})
        await newCategorie.save()
        res.status(201).json({message:'catégorie cree',success:true,data:newCategorie})
    }
    catch(err){
        res.status(500).json({message:'catégorie non cree', success:false,error:err.message})
    }
}
const getAllCategorieDoffre = async(req,res)=>{
    try{
        const categorie =await categorieDoffre.find().populate("offreDemploiId")
        res.status(200).json({success:true,data:categorie})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getcategorieDoffreById=async(req,res)=>{
    try{
        const categorie= await categorieDoffre.findById(req.params.id)
        if(!categorie){
            res.status(404).json({message:"catégorie non trover"})
        }
        res.status(200).json({message:"catégorie trouver",success:true,data:categorie})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
   
}
const deletCategorieDoffre=async(req,res)=>{
    try{
        const delet=await categorieDoffre.findByIdAndDelete(req.params.id)
        if(!delet)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"categorie supprimer"})
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}
const updateCtegorieDoffre=async(req,res)=>{
    try{
        const update=await categorieDoffre.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'categorie non trouver',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createcategorieDoffre,getAllCategorieDoffre,getcategorieDoffreById,deletCategorieDoffre,updateCtegorieDoffre}
