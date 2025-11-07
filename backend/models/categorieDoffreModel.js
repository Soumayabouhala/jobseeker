const mongoose=require('mongoose')
const categorieSchema=new mongoose.Schema({
    nom:{type:String},
    description:{type:String},
    offreDemploiId:[{type:mongoose.Schema.Types.ObjectId,ref:"offreDemploi"}]
})
module.exports=mongoose.model('categorieDoffre',categorieSchema)