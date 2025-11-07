const express=require('express')
const {createAdmin,getAllAdmin,getAdminById,updateAdmin,deletAdmin } = require("../controllers/adminController")
const router=express.Router()
router.post('/add',createAdmin)
router.get('/getall',getAllAdmin)
router.get('/getbyid/:id',getAdminById)
router.put('/update/:id',updateAdmin)
router.delete('/delete/:id',deletAdmin)
module.exports=router