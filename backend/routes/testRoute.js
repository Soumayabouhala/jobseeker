const express=require('express')
const {createTest,getAllTest,getTestById,deletTest,updateTest}=require("../controllers/testController")
const router=express.Router()
router.post('/add',createTest)
router.get('/getall',getAllTest)
router.get('/getbyid/:id',getTestById)
router.put('/update/:id',updateTest)
router.delete('/delete/:id',deletTest)
module.exports=router