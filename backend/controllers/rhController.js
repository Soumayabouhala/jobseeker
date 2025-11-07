const RH=require("../models/rhModel")
const sendEmail = require("../utils/sendEmail")
const {randomBytes}=require ("crypto")
const generatedCode=randomBytes(6).toString("hex")
const bcrypt=require('bcrypt')
const createRH = async (req, res) => {
  try {
    if (req.file) {
      req.body.logo = req.file.filename;
    }

    // Ne pas hasher manuellement ici !
    const { nomEntreprise, specialite, description, telE } = req.body;

    const newRH = new RH({
      ...req.body,
      code: generatedCode, // ton code d’activation
    });

    const savedRH = await newRH.save();

    const subject = "Mail de confirmation";
    const htmlmessage = `
      <p>Bonjour ${savedRH.nomEntreprise},</p>
      <p>Merci d'avoir créé un compte. Cliquez pour vérifier :</p>
      <a href="http://localhost:3000/user/verify/${savedRH.code}">Vérifier mon compte</a>
    `;

    const emailSend = await sendEmail(savedRH.email, subject, htmlmessage);

    if (emailSend) {
      return res.status(200).json({
        success: true,
        message: "RH créé et email envoyé",
        data: savedRH,
      });
    } else {
      return res.status(500).json({
        success: false,
        message: "RH créé mais email non envoyé",
        data: savedRH,
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

const getAllRH = async(req,res)=>{
    try{
        const rh =await RH.find()
        res.status(200).json({success:true,data:rh})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getRHById=async(req,res)=>{
    try{
        const rh= await RH.findById(req.params.id)
        if(!rh){
            res.status(404).json({message:"RH non trover"})
        }
        res.status(200).json({message:"RH trouver",success:true,data:rh})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
   
}
const deletRH=async(req,res)=>{
    try{
        const delet=await RH.findByIdAndDelete(req.params.id)
        if(!delet)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"Rh supprimer"})
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}
const updateRH=async(req,res)=>{
    try{
    const rh=await RH.findById(req.params.id)
    if(!rh){
        return res.status(404).json({success:false,message:"RH not found",data:null})
    }
    if(req.file){
        req.body.logo=req.file.filename
    }
    else{
        req.body.logo=rh.logo
    }
    if (req.body.password) {
      req.body.password = await bcrypt.hash(req.body.password, 10)
    }  
    const update=await RH.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'RH introuvable',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createRH,getAllRH,getRHById,deletRH,updateRH}
