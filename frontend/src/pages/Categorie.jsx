import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import Api from '../service/Api'

function Categorie() {
  const [offre,setOffre]=useState([])
  const dispatch=useDispatch()
  const getOffre=async()=>{
      try {
        const respanse=await Api.getOffre()
        console.log("les donnes des offres",respanse.data.data)
        setOffre(respanse.data.data)
      } catch (error) {
        console.log("donner introuvable",error)
      }
    }
  const postuler=async(offreId)=>{
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        alert("Vous devez être connecté pour postuler.")
        return;
      }
      const respanse=await Api.postuler(offreId)
      alert("Candidature envoyée avec succès !")
    console.log(respanse.data.data)
    } catch (error) {
      if (error.response?.status === 400) {
      alert("Vous avez déjà postulé à cette offre.")
    } else {
      alert("Erreur lors de la postulation.")
    }
    }
  }
  useEffect(()=>{
    getOffre()
    },[])
  return (
 <div> 
  <header className="header-area single-page">
    <div className="header-top">
      <div className="container">
        <div className="row">
          <div className="col-lg-2">
            <div className="logo-area">
              <a href="index.html"><img src="assets/images/logo-light.png" alt="logo" /></a>
            </div>
          </div>
          <div className="col-lg-10">
            <div className="custom-navbar">
              <span />
              <span />
              <span />
            </div>  
            <div className="main-menu main-menu-light">
              <ul>
                <li className="active"><Link to="/" >home</Link></li>
                <li><Link to="/Aboutus" >about us</Link></li>
                <li><Link to="/Categorie" >category</Link></li>
                <li><a >blog</a>
                  <ul className="sub-menu">
                    <li><Link to="/Bloghome">Blog Home</Link></li>
                    <li><Link to="/Blogdetail">Blog Details</Link></li>
                  </ul>
                </li>
                <li><Link to="/Contact">contact</Link></li>
                <li><a >pages</a>
                  <ul className="sub-menu">
                    <li><Link to="/Jobsearche">Job Search</Link></li>
                    <li><Link to="/Jobsingle">Job Single</Link></li>
                    <li><Link to="/Pricingplan">Pricing Plan</Link></li>
                  </ul>
                </li>
                <li className="menu-btn">
                  <Link to="/Login" className="login">log in</Link>
                  <a className="template-btn">sign up</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="page-title text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h2>Job Category</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  <section className="job-single-content section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-8">
          <div className="main-content">
            {offre?.length>0?(
              offre.slice(0,8)?.map((i)=>(
                <div className="single-content1">
              <div className="single-job mb-4 d-lg-flex justify-content-between">
                <div className="job-text">
                  <h4>{i.titre}</h4>
                  <ul className="mt-4">
                    <li className="mb-3"><h5><i className="fa fa-map-marker" /> {i.lieu} </h5></li>
                    <li className="mb-3"><h5><i className="fa fa-pie-chart" /> {i.description}</h5></li>
                    <li><h5><i className="fa fa-clock-o" /> {i.datePostulation}</h5></li>
                  </ul>
                </div>
                <div className="job-img align-self-center">
                  <img src="assets/images/job1.png" alt="job" />
                </div>
              </div>
                <button className="template-btn" onClick={()=>postuler(i._id)}>Postuler</button>
            </div>
              ))
            ):(<p className="text-center"> aucune offre disponible</p>)}            
          </div>
          <div className="more-job-btn mt-5 text-center">
            <a href="#" className="template-btn">more job post</a>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="sidebar mt-5 mt-lg-0">
            <div className="single-item mb-4">
              <h4 className="mb-4">jobs type</h4>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Full Time</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Part Time</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between">
                <span>Internship</span>
                <span className="text-right">25 job</span>
              </a>
            </div>
            <div className="single-item mb-4">
              <h4 className="mb-4">job by location</h4>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>New York</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>California</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Swizerland</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Canada</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between">
                <span>Sweden</span>
                <span className="text-right">25 job</span>
              </a>
            </div>
            <div className="single-item mb-4">
              <h4 className="mb-4">salary range</h4>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>$20,000-$30,000</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between mb-3">
                <span>$25,000-$45,000</span>
                <span className="text-right">25 job</span>
              </a>
              <a href="#" className="sidebar-btn d-flex justify-content-between">
                <span>$40,000-$70,000</span>
                <span className="text-right">25 job</span>
              </a>
            </div>
            <div className="single-item">
              <h4 className="mb-4">filter by salary</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>


  )
}

export default Categorie
