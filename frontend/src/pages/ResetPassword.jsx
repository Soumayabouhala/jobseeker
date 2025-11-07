import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Api from '../service/Api'

function ResetPassword() {
  const {token}=useParams()
  const [password,setPassword]=useState("")
  const [newPassword,setNewpassword]=useState("")
  const navigate=useNavigate()
  const reset=async(e)=>{
    try {
      e.preventDefault()
      if(password!==newPassword){
        alert("les mot passe ne sont pas coresspondant")
      }
      const respanse=await Api.resetPassword({password},token)
      if(respanse){
        alert("mot passe est changer en succe")
        navigate("/Login")
      }
      else{
        alert("mot passe n'est pas changer")
      }
    } catch (error) {
      console.log("mot passe non changer",error)
    }
  }
  return (
    <div>
      <header className="header-area single-page">
    <div className="page-title text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h2>Reset Password</h2>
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
        <form onSubmit={reset}>
          <div className="mb-3">
            <input  type="password"  className="form-control text-center"  placeholder="New Password" name='password' value={password} required onChange={(e)=>setPassword(e.target.value)}/>
          </div>
          <div className="mb-3">
            <input  type="password"  className="form-control text-center"  placeholder=" New Password" name='newPassword' value={newPassword} required onChange={(e)=>setNewpassword(e.target.value)}/>
          </div>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button type="submit" className="template-btn">Envoyer</button>
          </div>
        </form>  
      </div>
    </div>
  </div>
</section> 
    </div>
  )
}

export default ResetPassword
