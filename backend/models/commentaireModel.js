const mongoose=require('mongoose')
const commentaireSchema=new mongoose.Schema({
    contenu:{type:String},
    date:{type: Date,default: Date.now },
    condidatId:{type:mongoose.Schema.Types.ObjectId,ref:"condidat"},
    rhId:{type:mongoose.Types.ObjectId,ref:"rh"}
})
module.exports=mongoose.model("commentaire",commentaireSchema)