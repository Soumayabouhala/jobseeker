const express=require ('express')
const {createcategorieDoffre,getAllCategorieDoffre,getcategorieDoffreById,deletCategorieDoffre,updateCtegorieDoffre}=require('../controllers/categorieDoffreController')
const router=express.Router()
router.post('/add',createcategorieDoffre)
router.get('/getall',getAllCategorieDoffre)
router.get('/getbyid/:id',getcategorieDoffreById)
router.put('/update/:id',updateCtegorieDoffre)
router.delete('/delet/:id',deletCategorieDoffre)
module.exports=router