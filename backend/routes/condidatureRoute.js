const express=require('express')
const{createCondidature,getAllCondidature,getByIdCandidature,deletCondidature,updateCondidature}=require('../controllers/condidatureController')
const router=express.Router()
router.post('/add',createCondidature)
router.get('/getall',getAllCondidature)
router.get('/getbyid/:id',getByIdCandidature)
router.delete('/delete/:id',deletCondidature)
router.put('/update/:id',updateCondidature)
module.exports=router