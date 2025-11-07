const commentaire=require('../models/commentaireModel')
const condidat=require('../models/condidatModel')
const rh=require('../models/rhModel')
const mongoose=require('mongoose')
const createCommentaire=async(req,res)=>{
    try {
        const {contenu,condidatId,rhId}=req.body
        if((!contenu||(!condidatId&&!rhId))){
            return res.status(400).json({success:false,message:"donnees manquantes"})
        }
        if (condidatId && rhId) {
            return res.status(400).json({ success: false, message: "Le commentaire ne peut pas être lié à la fois à un condidat et un RH" });
        }
        if (condidatId && !mongoose.Types.ObjectId.isValid(condidatId)) {
        return res.status(400).json({success: false,message: "ID condidat invalide"})}

        if (rhId && !mongoose.Types.ObjectId.isValid(rhId)) {
        return res.status(400).json({success: false,message: "ID RH invalide"})}

        const newCommentaire=new commentaire(req.body)
        const savedComentaire=await newCommentaire.save()
        if (condidatId) {
      await condidat.findByIdAndUpdate(condidatId, { $push: { commentaireId: newCommentaire._id } })
    } else if (rhId) {
      await rh.findByIdAndUpdate(rhId, { $push: { commentaireId: newCommentaire._id } })
    }
        return res.status(201).json({success:true,message:"commentaire cree",data:savedComentaire})
    } catch (error) {
        return res.status(500).json({message:'commentaire non cree', success:false,error:error.message})
    }
}
const getAllCommentaire=async(req,res)=>{
    try {
        const commentaires=await commentaire.find().populate({path:"condidatId",module:"condidate"})
        .populate({path:"rhId",module:"rh"}).sort({date:1})
        return res.status(200).json({success:true,message:"commentaires affiches",data:commentaires})
    } catch (error) {
        return res.status(500).json({success:false,error:error.message})
    }
}
const getCommentaireById=async(req,res)=>{
    try {
        const {id}=req.params
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false,message:"id invalide"})
        }
        const Commentaire=await commentaire.findById(id).populate({path:"condidatId",module:"condidate"})
        .populate({path:"rhId",module:"rh"}).sort({date:1})
        if(!Commentaire){
            return res.status(400).json({message:"commentaire non trouver"})
        }
        return res.status(200).json({message:"commentaire trouver",success:true,data:Commentaire})
    } catch (error) {
        return res.status(500).json({success:false,error:error.message})
    }
}
const deletCommentaire=async(req,res)=>{
    try {
        const commentaireData=await commentaire.findById(req.params.id)
        if(!commentaireData){
            return res.status(404).json({success:false,message:"commentaire non trouver"})
        }
        await condidat.findByIdAndUpdate(commentaireData.condidatId,{$pull:{commentaireId:req.params.id}})
        await rh.findByIdAndUpdate(commentaireData.rhId,{$pull:{commentaireId:req.params.id}})
        await commentaire.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message: "commentaire supprime"})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateCommentaire=async(req,res)=>{
    try{
    const Commentaire=await commentaire.findById(req.params.id)
        if(!Commentaire){
            return res.status(404).json({success:false,message:"commentaire non trouver",data:null})
        }
        const update=await commentaire.findByIdAndUpdate(req.params.id,req.body,{new:true})
        .populate({path:"condidatId",module:"condidat"}).populate({path:"rhId",module:"rh"})
    return res.status(200).json({success:true,message:"commentaire trouver",data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createCommentaire,getAllCommentaire,getCommentaireById,deletCommentaire,updateCommentaire}
