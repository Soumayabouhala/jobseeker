const multer=require ('multer')
const path=require ('path')
const storage=multer.diskStorage({
    destination:function(req,file,cb)
    {cb(null,"uplods/")},
    filename:function(req,file,cb){
        const uniquename=Date.now()+ path.extname(file.originalname)
        cb(null,uniquename)
    }
})
const upload=multer({storage:storage})
module.exports=upload
