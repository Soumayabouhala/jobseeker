const express=require('express')
const {createCommentaire,getAllCommentaire,getCommentaireById,deletCommentaire,updateCommentaire}=require('../controllers/commentaireController')
const router=express.Router()
router.post('/add',createCommentaire)
router.get('/getall',getAllCommentaire)
router.get('/getbyid/:id',getCommentaireById)
router.put('/update/:id',updateCommentaire)
router.delete('/delete/:id',deletCommentaire)
module.exports=router