const offreDemploi=require('../models/offreDemploiModel')
const categorieDoffre=require('../models/categorieDoffreModel')
const rh =require('../models/rhModel')
const mongoose=require('mongoose')
const createOffreDemploi=async(req,res)=>{
    try {    
        const newOffre = await offreDemploi(req.body)
        await categorieDoffre.findByIdAndUpdate(req.body.categorieDoffreId, {
        $push: { offreDemploiId: newOffre._id }})
        await rh.findByIdAndUpdate(req.body.rhId,{$push:{offreDemploiId:newOffre._id}})
        const savedOffre=await newOffre.save()
        return res.status(201).json({success:true,message:"offre d'emploi cree",data:savedOffre})
    } catch (error) {
        return res.status(500).json({message:'offre non cree', success:false,error:error.message})
    }
}
const getAllOffre=async(req,res)=>{
    try {
        const offres=await offreDemploi.find().populate({path:"categorieDoffreId",module:"categorieDoffre"})
        .populate({path:"rhId",module:"rh"})
        return res.status(200).json({success:true,message:"offres d'emplois affiches",data:offres})
    } catch (error) {
        return res.status(500).json({success:false,error:error.message})
    }
}
const getOffreById=async(req,res)=>{
    try {
        const {id}=req.params
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false,message:"id invalide"})
        }
        const offre=await offreDemploi.findById(id).populate({path:"categorieDoffreId",module:"categorieDoffre"})
        .populate({path:"rhId",module:"rh"})
        if(!offre){
            return res.status(400).json({message:"offre d'emploi non trouver"})
        }
        return res.status(200).json({message:"offre d'emploi trouver",success:true,data:offre})
    } catch (error) {
        return res.status(500).json({success:false,error:error.message})
    }
}
const deletOffre = async (req, res) => {
  try {
    const offerData = await offreDemploi.findById(req.params.id)
    if (!offerData) {
      return res.status(404).json({ success: false, message: "offre non trouvée" })
    }

    if (offerData.categorieDoffreId) {
      await categorieDoffre.findByIdAndUpdate(
        offerData.categorieDoffreId,
        { $pull: { offreDemploiId: offerData._id } }
      )
    }

    if (offerData.rhId) {
      await rh.findByIdAndUpdate(
        offerData.rhId,
        { $pull: { offreDemploiId: offerData._id } }
      )
    }

    await offreDemploi.findByIdAndDelete(req.params.id)

    return res.status(200).json({ success: true, message: "offre d'emploi supprimée" })
  } catch (error) {
    console.error("Erreur lors de la suppression :", error)
    return res.status(500).json({ success: false, message: error.message })
  }
}

const updateOffre=async(req,res)=>{
    try{
    const offre=await offreDemploi.findById(req.params.id)
        if(!offre){
            return res.status(404).json({success:false,message:"offre d'emploi non trouver",data:null})
        }
        const update=await offreDemploi.findByIdAndUpdate(req.params.id,req.body,{new:true})
        .populate({path:"categorieDoffreId",module:"categorieDoffre"}).populate({path:"rhId",module:"rh"})
    return res.status(200).json({success:true,message:"offre d'emploi trouver",data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createOffreDemploi,getAllOffre,getOffreById,deletOffre,updateOffre}
