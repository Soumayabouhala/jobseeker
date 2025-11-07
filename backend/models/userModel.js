const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const baseOptions={discriminatorKey:"role",collection:"users"}//pour heritage
const userSchema=new mongoose.Schema({
    nom:{type:String},
    prenom:{type:String},
    adress:{type:String},
    tel:{type:Number},
    email:{type:String},
    password:{type:String},
    role:{type:String},
    resttoken:{type:String},
    code:{type:String},
    verfier:{type:Boolean,default:false}
},baseOptions)
userSchema.pre("save", async function (next) {
  // Vérifie si le mot de passe a été modifié
  if (!this.isModified("password")) {
    return next();
  }
  // Vérifie si le mot de passe semble déjà haché (bcrypt commence par $2a$ ou $2b$)
  if (this.password.startsWith("$2a$") || this.password.startsWith("$2b$")) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
module.exports=mongoose.model('user',userSchema)