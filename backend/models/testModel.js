const mongoose=require('mongoose')
const testSchema=new mongoose.Schema({
    entretienTest:{type:String},
    score:{type:Number},
    condidatId:[{type:mongoose.Schema.Types.ObjectId,ref:"condidat"}],
    rhId:{type:mongoose.Schema.Types.ObjectId,ref:"rh"}
})
module.exports=mongoose.model("test",testSchema)