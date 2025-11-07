const mongoose=require('mongoose')
const userModel=require('./userModel')
const rhShema=new mongoose.Schema({
    nomEntreprise:{type:String},
    specialite:{type:String},
    description:{type:String},
    telE:{type:Number},
    logo:{type:String},
    commentaireId:[{type:mongoose.Schema.Types.ObjectId,ref:"commentaire"}],
    offreDemploiId:[{type:mongoose.Schema.Types.ObjectId,ref:"offreDemploi"}],
    testId:[{type:mongoose.Schema.Types.ObjectId,ref:"test"}]

})
userModel.discriminator('rh',rhShema)
module.exports=mongoose.model("rh")