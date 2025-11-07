const mongoose=require('mongoose')
const offreDemploiSchema=new mongoose.Schema({
    titre:{type:String},
    description:{type:String},
    datePostulationOffre:{type:Date , default:Date.now},
    typeContrat:{type:String},
    lieu:{type:String},
    categorieDoffreId:{type:mongoose.Schema.Types.ObjectId,ref:"categorieDoffre"},
    rhId:{type:mongoose.Schema.Types.ObjectId,ref:"rh"},
    condidatureId:[{type:mongoose.Schema.Types.ObjectId,ref:"condidature"}]
})
module.exports=mongoose.model("offreDemploi",offreDemploiSchema)