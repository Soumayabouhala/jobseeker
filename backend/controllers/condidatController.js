const condidat =require("../models/condidatModel")
const {randomBytes}=require ("crypto")
const sendEmail=require("../utils/sendEmail")
const generateCode=randomBytes(6).toString("hex")
const bcrypt=require('bcrypt')
const createCandidat=async(req,res)=>{
    try {
        if(req.file){
            req.body.cv=req.file.filename
        }
    const {dateDeNaissance,niveauEtude,experience}=req.body
    const nouveauCandidat=new condidat({...req.body,code:generateCode})
    const savedCandidat=await nouveauCandidat.save()
    const subject="mail de confirmation"
    const htmlmessage= `<!DOCTYPE html>
                              <html lang="en">
                              <head>
                                  <meta charset="UTF-8">
                                  <meta http-equiv="X-UA-Compatible" content="IE=edge">
                                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                  <title>Email de Confirmation</title>
                                  <style>
                                      body {
                                          font-family: Arial, sans-serif;
                                          background-color: #F4F4F4;
                                          margin: 0;
                                          padding: 0;
                                      }
                                      .container {
                                          width: 100%;
                                          max-width: 600px;
                                          margin: 0 auto;
                                          background-color: #FFFFFF;
                                          padding: 20px;
                                          border-radius: 8px;
                                          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                                      }
                                      h1 {
                                          color: #333333;
                                          font-size: 24px;
                                          margin-bottom: 20px;
                                      }
                                      p {
                                          font-size: 16px;
                                          color: #555555;
                                      }
                                      .button {
                                          display: inline-block;
                                          padding: 12px 25px;
                                          background-color: #0AACC3;
                                          color: white;
                                          text-decoration: none;
                                          border-radius: 5px;
                                          margin-top: 20px;
                                          text-align: center;
                                          font-weight: bold;
                                      }
                                      .button:hover {
                                          background-color: #63B6D4;
                                      }
                                      footer {
                                          margin-top: 40px;
                                          font-size: 12px;
                                          color: #888888;
                                          text-align: center;
                                      }
                                  </style>
                              </head>
                              <body>
                                  <div class="container">
                                      <h1>Bonjour ${savedCandidat.nom},</h1>
                                      <p>Merci d'avoir créé un compte avec nous. Pour activer votre compte, veuillez cliquer sur le bouton ci-dessous :</p>
                                      <a href="http://localhost:3000/user/verify/${savedCandidat.code}" class="button">Vérifier mon compte</a>
                                      <footer>
                                          <p>Si vous n'avez pas créé ce compte, ignorez simplement cet email.</p>
                                      </footer>
                                  </div>
                              </body>
                              </html>`
        const emailSend=await sendEmail(savedCandidat.email,subject,htmlmessage)
        if(emailSend){
            return res.status(200).json({success:true,message:"condidat cree et email envoyer",data:savedCandidat})
        }
        else{
            return res.status(500).json({success:false,message:"condidat cree mais email non envoyer",data:savedCandidat})
        }
    } catch (error) {
        res.status(500).json({success:false,message:error.message})
    }
}
const getAllCondidat = async(req,res)=>{
    try{
        const condidats =await condidat.find()
        res.status(200).json({success:true,data:condidats})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getCondidatById=async(req,res)=>{
    try{
        const Condidat= await condidat.findById(req.params.id)
        if(!Condidat){
            res.status(404).json({message:"condidat non trover"})
        }
        res.status(200).json({message:"condidat trouver",success:true,data:Condidat})
    }
    catch(error){
        res.status(500).json({success:false,message:error.message})
    }
   
}
const deletCondidat=async(req,res)=>{
    try{
        const deleted=await condidat.findByIdAndDelete(req.params.id)
        if(!deleted)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"condidat supprimer"})
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}
const updateCondidat=async(req,res)=>{
    try{
    const Condidat=await condidat.findById(req.params.id)
    if(req.file){
        req.body.cv=req.filename
    }
    else{
        req.body.cv=Condidat.cv
    } 
    if (req.body.password) {
          req.body.password = await bcrypt.hash(req.body.password, 10)
    }   
    const update=await condidat.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'condidat non trouve',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createCandidat,getAllCondidat,getCondidatById,deletCondidat,updateCondidat}   
