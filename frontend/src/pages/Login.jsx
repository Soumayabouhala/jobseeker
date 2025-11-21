import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Api from '../service/Api'
import { login } from '../redux/AuthSlice'

function Login() {
  const [data,setData]=useState({email:"",password:""})
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const isAuthenticated=useSelector((state)=>state.auth.isAuthenticated)
  const user=useSelector((state)=>state.auth.user)
  const unchangehandler=(e)=>{
    setData({
      ...data,[e.target.name]:e.target.value
    })
  }
  const logIn=async(e)=>{
    try {
      e.preventDefault()
      const respanse=await Api.login(data)
      console.log("data",respanse.data.data)
      const user=respanse.data.data
      const role=user?.role
      const accessToken = respanse.data.accessToken
      localStorage.setItem("token", accessToken)
      if(role==="condidat"){
        alert("authentifier avec succe")
        const userData={
          user:{
            nom:user.nom,
            prenom:user.prenom,
            adress:user.adress,
            tel:user.tel,
            email:user.email,
            dateDENaissance:user.dateDeNaissance,
            niveauEtude:user.niveauEtude,
            exprience:user.exprience,
            cv:user.cv
          },
          token:{
            accessToken:user.resettoken
          }
        }
        dispatch(login(userData))
        localStorage.setItem("user",JSON.stringify(user))
        navigate("/")
      }
      else if(role==="rh"){
        alert("authentifier avec succe")
        const userData={
          user:{
            nom:user.nom,
            prenom:user.prenom,
            adress:user.adress,
            tel:user.tel,
            email:user.email,
            nomEntreprise:user.nomEntreprise,
            description:user.description,
            specialite:user.specialite,
            telE:user.telE,
            logo:user.logo
          },
          token:{
            accessToken:user.resettoken
          }
        }
        dispatch(login(userData))
        localStorage.setItem("user",JSON.stringify(user))
        navigate("/Rhdashbores")
      }
      else{
        alert("acce refuse verifier vous information")
      }
    } catch (error) {
      console.log("login immpossible",error)
    }
  }
  return (
    <div>
      <header className="header-area single-page">
    <div className="page-title text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h2>Login</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  <section className="contact-form section-padding3">
  <div className="container pt-4">
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8 col-sm-10">
        <form onSubmit={logIn}>
          <div className="mb-3">
            <input  type="email"  className="form-control text-center"  placeholder="Email" name='email' required onChange={unchangehandler}/>
          </div>
          <div className="mb-3">
            <input  type="password"  className="form-control text-center"  placeholder="Password" name='password'  required onChange={unchangehandler}/>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <button type="submit" className="template-btn">Envoyer</button>
            <Link to="/Forgetpassword" className="btn btn-warning bg-transparent border-0 p-0">  Forgot Password?</Link>
          </div>
        </form>  
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Login
