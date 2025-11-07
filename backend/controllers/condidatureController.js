const condidature=require('../models/condidatureModel')
const condidat=require('../models/condidatModel')
const offreDemploi=require('../models/offreDemploiModel')
const createCondidature=async(req,res)=>{
    try {
        const newCondidature=new condidature(req.body)
        await condidat.findByIdAndUpdate(req.body.condidatId,{$push:{condidatureId:newCondidature._id}})
        await offreDemploi.findByIdAndUpdate(req.body.offreDemploiId,{$push:{condidatureId:newCondidature._id}})
        const savedCondidature = await newCondidature.save()
        return res.status(201).json({success:true,message:'condiature ajouter',data:savedCondidature})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const getAllCondidature=async(req,res)=>{
    try {
        const condidatures=await condidature.find().populate({path:"offreDemploiId",module:"offreDemploi"})
        .populate({path:"condidatId",module:"condidat"})
        return res.status(200).json({success:true,data:condidatures})
    } catch (error) {
       return res.status(500).json({success:false,message:error.message}) 
    }
}
const getByIdCandidature=async(req,res)=>{
    try {
        const {id}=req.params
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false,message:"id invalide"})
        }
        const Condiature=await condidature.findById(id).populate({path:"offreDemploiId",module:"offreDemploi"})
        .populate({path:"condidatId",module:"condidat"})
        if(!Condiature){
            res.status(404).json({message:"condidature non trouve"})
        }
        res.status(200).json({success:true,message:"condidature trouve",data:Condiature})
    } catch (error) {
        res.status(500).json({success:false,message:error.message})
    }
}
const deletCondidature=async(req,res)=>{
    try {
        const condidatureData=await condidature.findById(req.params.id)
        if(!condidatureData){
            return res.status(404).json({success:false,message:"condidature non trouve"})
        }
        await condidat.findByIdAndUpdate(condidatureData.condidatId,{$pull:{condidatId:req.params.id}})
        await offreDemploi.findByIdAndUpdate(condidatureData.offreDemploiId,{$pull:{offreDemploiId:req.params.id}})
        await condidature.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message: "condidature supprime"})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateCondidature=async(req,res)=>{
    try{
    const Condidature=await condidature.findById(req.params.id)
        if(!Condidature){
            return res.status(404).json({success:false,message:"condidature non trouver",data:null})
        }
        const update=await condidature.findByIdAndUpdate(req.params.id,req.body,{new:true}).populate({path:"offreDemploiId",module:"offreDemploi"})
        .populate({path:"condidatId",module:"condidat"})
    return res.status(200).json({success:true,message:"condidature trouver",data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createCondidature,getAllCondidature,getByIdCandidature,deletCondidature,updateCondidature}