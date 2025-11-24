const mongoose=require('mongoose')
const condidatureSchema=new mongoose.Schema({
    dateDePostulation:{type: Date,default: Date.now },
    cv:{type:String},
    motivation:{type:String},
    offreDemploiId:{type:mongoose.Schema.Types.ObjectId,ref:"offreDemploi"},
    condidatId:{type:mongoose.Schema.Types.ObjectId,ref:"condidat"}
})
module.exports=mongoose.model('condidature',condidatureSchema)
