const jwt=require("jsonwebtoken")
const auth=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1]
    if(!token){
        return res.status(401).json({message:"acces refuse , token manquant"})
    }
    try {
        const decoded=jwt.verify(token,process.env.accessKey)
        req.user=decoded
        next()
    } catch (error) {
        return res.status(400).json({message:"token invalide"})
    }
}
module.exports=auth