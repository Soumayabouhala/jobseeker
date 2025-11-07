import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../service/Api'

function Registre() {
  const [formType,setFormType]=useState('condidat')
  const [condidat,setCandidat]=useState({
    nom:"",
    prenom:"",
    tel:"",
    adress:"",
    email:"",
    password:"",
    dateDeNaissance:"",
    niveauEtude:"",
    experience:"",
    cv:null

  })
  const [rh,setRh]=useState({
    nom:"",
    prenom:"",
    tel:"",
    adress:"",
    email:"",
    password:"",
    nomEntreprise:"",
    specialite:"",
    description:"",
    telE:"",
    logo:"",
  })
  const navigate=useNavigate()
  const unchangeCondidatHandler=(e)=>{
    const {name , value , files}=e.target
    if(name==="cv"){
      setCandidat({...condidat,[name]:files[0]})
    }
    else{
      setCandidat({...condidat,[name]:value})
    }
  }
  const unchangeRhHandler=(e)=>{
    const {name , value , files}=e.target
    if(name==="logo"){
      setRh({...rh,[name]:files[0]})
    }
    else{
      setRh({...rh,[name]:value})
    }
  }
  const handleButtonClick=(type)=>{
    setFormType(type)
  }
  const registreCondidat=async(e)=>{
    console.log("debut de soumission pour condidat",condidat)
    try {
      e.preventDefault()
      const formData=new FormData()
      formData.append("nom",condidat.nom)
      formData.append("prenom",condidat.prenom)
      formData.append("tel",condidat.tel)
      formData.append("adress",condidat.adress)
      formData.append("email",condidat.email)
      formData.append("password",condidat.password)
      formData.append("dateDeNaissance",condidat.dateDeNaissance)
      formData.append("experience",condidat.experience)
      formData.append("niveauEtude",condidat.niveauEtude)
      formData.append("cv",condidat.cv)
      formData.append("role","condidat")
      const response=await Api.registreCondidat(formData)
      console.log("creation valide",response.data.data)
      alert("creation en succe")
      navigate("/Login")
    } catch (error) {
      console.log("creation invalide",error)
    }
  }
  const registreRh=async(e)=>{
    try {
      e.preventDefault()
      const formData=new FormData()
      formData.append("nom",rh.nom)
      formData.append("prenom",rh.prenom)
      formData.append("tel",rh.tel)
      formData.append("adress",rh.adress)
      formData.append("email",rh.email)
      formData.append("password",rh.password)
      formData.append("nomEntreprise",rh.nomEntreprise)
      formData.append("specialite",rh.specialite)
      formData.append("description",rh.description)
      formData.append("telE",rh.telE)
      formData.append("logo",rh.logo)
      formData.append("role","rh")
      const response=await Api.registreRh(formData)
      console.log("creasion valide",response.data.data)
      alert("creation en succe")
      navigate("/Login")
    } catch (error) {
      console.log("creation invalide",error)
    }
  }
  return (
 <div>
  <header className="header-area single-page">
    <div className="page-title text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h2>Create Account</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  <section className="contact-form section-padding3">
  <div className="container-fluid pt-5">
    <div className="row px-xl-5">
      <div className="col-lg-12 mb-5">
        <div className="text-center mt-4 mb-4">
            <button type="submit" className="template-btn m-3 " onClick={()=>handleButtonClick('condidat')}>Condidat</button>
            <button type="submit" className="template-btn" onClick={()=>handleButtonClick('rh')}>RH</button>
          </div>
          {formType==='condidat'&&(
          <div> 
          <form onSubmit={registreCondidat}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Votre nom" name='nom' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Votre prénom" name='prenom' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Votre adresse" name='adress' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="number" className="form-control" placeholder="Votre numéro de tel" name='tel' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="email" className="form-control" placeholder="Votre email" name='email' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="password" className="form-control" placeholder="Votre mot de passe" name='password' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Date de naissance" name='dateDeNaissance'  onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Niveau d'étude" name='niveauEtude' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Expérience" name='experience' required onChange={unchangeCondidatHandler}/>
            </div>
            <div className="col-md-12 mb-3">
              <label> Votre CV</label>
              <input type="file" className="form-control"  name='cv' onChange={unchangeCondidatHandler}/>
            </div>
          </div>
          <div className="text-center mt-4">
            <button type="submit" className="template-btn" >Envoyer</button>
          </div>
        </form>
        </div>)}
        {formType==='rh'&&(
          <div>
            <form onSubmit={registreRh}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Votre nom" name='nom' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Votre prénom" name='prenom' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Votre adresse" name='adress' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="number" className="form-control" placeholder="Votre numéro de tel" name='tel' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="email" className="form-control" placeholder="Votre email" name='email' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="password" className="form-control" placeholder="Votre mot de passe" name='password' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Nom entreprise" name='nomEntreprise' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Tel Entreprise" name='telE' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Spesialite" name='specialite' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-6 mb-3">
              <input type="text" className="form-control" placeholder="Description" name='description' required onChange={unchangeRhHandler}/>
            </div>
            <div className="col-md-12 mb-3">
              <label> Logo de votre entreprise</label>
              <input type="file" className="form-control" name='logo' required onChange={unchangeRhHandler}/>
            </div>
          </div>
          <div className="text-center mt-4">
            <button type="submit" className="template-btn" >Envoyer</button>
          </div>
        </form>
          </div>
        )}
      </div>
    </div>
  </div>
</section>
</div>
  )
}

export default Registre
