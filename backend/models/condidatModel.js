const mongoose=require ('mongoose')
const userModel=require('./userModel')
const condidatSchema=new mongoose.Schema({
    dateDeNaissance:{type:String},
    niveauEtude:{type:String},
    experience:{type:String},
    cv:{type:String},
    commentaireId:[{type:mongoose.Schema.Types.ObjectId,ref:"commentaire"}],
    testId:[{type:mongoose.Schema.Types.ObjectId,ref:"test"}],
    condidatureId:[{type:mongoose.Schema.Types.ObjectId,ref:"condidature"}]
})
userModel.discriminator('condidat',condidatSchema)//heritage
module.exports=mongoose.model('condidat')