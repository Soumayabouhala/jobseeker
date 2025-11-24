const bcrypt=require('bcrypt')
const user=require('../models/userModel')
const jwt=require('jsonwebtoken')
const {join}=require("path")
const sendEmail = require('../utils/sendEmail')
const generationDeAccessToken=(user)=>{
    return jwt.sign({id:user._id},process.env.accessKey,{expiresIn:"1h"})
}
const generatioDeRefrechToken=(user)=>{
    return jwt.sign({id:user._id},process.env.refrechKey,{expiresIn:"48h"})
}
const register=async(req,res)=>{
    try {
        const {nom,email,password}=req.body
        console.log("contenu",req.body)
        const existeUser=await user.findOne({email})
        if(existeUser){
            return res.status(400).json({message:"email existe"})
        }
        const passwordHache=await bcrypt.hash(password,10)
        const utilisateur=new user({nom,email,password:passwordHache})
        await utilisateur.save()
        res.status(201).json({message:"utilisateur ajouter",utilisateur})
    } catch (error) {
        res.status(500).json({success:false , message:error.message})
    }
}
let refrechTokens = []
const login=async(req,res)=>{
    try {
        const {email,password}=req.body
        console.log("password",password)
        const verifyUser=await user.findOne({email})
        if(!verifyUser){
            return res.status(400).json({message:'email not existe'})
        }
        const motpass=await bcrypt.compare(password,verifyUser.password)
        if(!motpass){
            return res.status(400).json({message:'password incorrect'})
        }
        console.log("password de utilisateur",motpass)
        const accessToken=generationDeAccessToken(verifyUser)
        const refrechToken=generatioDeRefrechToken(verifyUser)
        refrechTokens.push(refrechToken)
        return res.status(200).json({message:"login successfuly",success:true,data:verifyUser,accessToken,refrechToken})
    } catch (error) {
        res.status(500).json({success:false,message:error.message})
    }
}
const logout=async(req,res)=>{
    try {
        const {refrechToken}=req.body
        if(!refrechToken){
            return res.status(400).json({message:'no token profided'})
        }
        refrechTokens=refrechTokens.filter(token=>token!==refrechToken)
        return res.status(200).json({message:'log out successful',success:true})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const getProfil=async(req,res)=>{
    try {
        const userId=req.params.id
        const utilisateur=await user.findById(userId).select("-password")
        return res.status(200).json({success:true,message:'profil affiche',data:utilisateur})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const updateProfil=async(req,res)=>{
    try {
    const userId=req.params.id
    const {nom,prenom,tel,adress,email,password}=req.body
    const updateData={nom,prenom,tel,adress,email,password} 
    if(password){
        updateData.password=await bcrypt.hash(password,10)
    }
    const updateprofil=await user.findByIdAndUpdate(userId,updateData,{new:true}).select("-password")
    if(!updateprofil){
        return res.status(400).json({success:false,message:"profil introuvable"})
    }
    return res.status(200).json({success:true,message:"profil trouve",data:updateprofil})
    } catch (error) {
       return res.status(500).json({success:false,message:error.message}) 
    }
    
}
const resetPassword=async(req,res)=>{
    const {token}=req.params
    const {password}=req.body
    try {
        if(!token){
            return res.status(400).json({success:false,message:"missed token"})
        }
        let decoded;
        const verifierToken =await jwt.verify(req.params.token,process.env.accessKey,async(error)=>{
            if(error){
                res.status(400).json({success:false,message:"can not verify token",data:null})
            }
            
        })
        const userData=await user.findOne({resttoken:token})
        if(!userData){
            return res.status(404).json({success:false,message:"utilisateur non trouver"})
        }
        const passwordHache=await bcrypt.hash(password,10)
        userData.password=passwordHache
        userData.resttoken=undefined
        await userData.save()
        res.status(200).json({message:" tu peut changer votre mot de passe"})
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}
const forgetPassword=async(req,res)=>{
    try {
        const {email}=req.body
        const utilisateur=await user.findOne({email})
        if(!utilisateur){
            return res.status(400).json({success:false,messsage:"email n'esicte pas"})
        }
        const token =jwt.sign({id:utilisateur._id},process.env.accessKey,{expiresIn:"30m"})
        utilisateur.resttoken=token
        await utilisateur.save()
        const resetLink=`http://localhost:3001/Resetpassword/${token}`
        const subject ="Reset password"
        const htmlmessage=`<h2>Hello ${utilisateur.nom}</h2>
        <p> cet lien est pour recuperer votre mot de passe </p>
        <a href=${resetLink}>${resetLink}</a> `
        const emailSend=await sendEmail(utilisateur.email,subject,htmlmessage)
        if(emailSend){
            return res.status(200).json({success:true, message:"reset email send"})
        }
        else{
            return res.status(500).json({message:"failed to send email"})
        }
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const verify=async(req,res)=>{
    try {
        const userData=await user.findOne({code:req.params.code})
        if(!userData){
            return res.sendFile(join(__dirname+"../../template/error.html"))
        }
        await user.updateOne({
            _id:userData._id
        },{
            $unset:{code:""},
            $set:{verifier:true}
        })
        return res.sendFile(join(__dirname+"../../template/success.html"))
    } catch (error) {
         return res.sendFile(join(__dirname+"../../template/error.html"))
    }
}
const updatePassword= async(req,res)=>{
    try {
        const {password,newPassword}=req.body
        const utilisateur=await user.findById(req.params.id)
        if(!utilisateur){
            return res.status(404).json({success:false,message:"utilisateur n'exicte pas"})
        }
        const compare=await bcrypt.compare(password,utilisateur.password)
        if(!compare){
            return res.status(404).json({success:false,message:"l'ancien mot passe est incorrect"})
        }
        user.password=await bcrypt.hash(newPassword,10)
        await utilisateur.save()
        res.status(200).json({success:true,message:"mot de passe mis à jour avec succes "})
    } catch (error) {
        res.status(500).json({success:false,message:error.message})
    }
}
module.exports={register,login,logout,getProfil,updateProfil,forgetPassword,resetPassword,verify,updatePassword}