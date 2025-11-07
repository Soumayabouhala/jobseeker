const express=require('express')
const {createOffreDemploi,getAllOffre,getOffreById,deletOffre,updateOffre}=require('../controllers/offreDemploiController')
const router=express.Router()
router.post('/add',createOffreDemploi)
router.get('/getall',getAllOffre)
router.get('/getbyid/:id',getOffreById)
router.put('/update/:id',updateOffre)
router.delete('/delete/:id',deletOffre)
module.exports=router