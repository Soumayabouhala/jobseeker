import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../service/Api'

function ForgetPassword() {
  const [data,setData]=useState({email:""})
  const navigate=useNavigate()
  const unchangehandler=(e)=>{
    setData({
      ...data,[e.target.name]:e.target.value
    })
  }
  const forget=async(e)=>{
    try {
      e.preventDefault()
      const respance=await Api.forgetPassword(data)
      console.log("forget",respance)
      if(respance){
        alert("mail envoyer")
      }
      else{
        alert("error d'envoyer de mail")
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <header className="header-area single-page">
    <div className="page-title text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h2>Forget password</h2>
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
        <form onSubmit={forget}>
            <p>Entre votre email pour recevoire un link de reset password</p>
          <div className="mb-3">
            <input  type="email"  className="form-control text-center"  placeholder="Email" name='email'  required onChange={unchangehandler}/>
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

export default ForgetPassword
