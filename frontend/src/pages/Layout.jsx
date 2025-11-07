import React, { useEffect, useState } from 'react'
import Api from '../service/Api'
import { useDispatch } from 'react-redux'

function Layout() {
  const [categorie,setCategorie]=useState([])
  const [rh,setRh]=useState([])
  const [offre,setOffre]=useState([])
  const dispatch=useDispatch()
  const getCategorie=async()=>{
    try {
      const respanse=await Api.getCategorie()
      console.log("les donne de notre categorie sont ",respanse.data.data)
      setCategorie(respanse.data.data)
    } catch (error) {
      console.log("categoire introuvable",error)
    }
  }
  const getRh=async()=>{
    try {
      const respanse=await Api.getRh()
      console.log("les donne de RH sont", respanse.data.data)
      setRh(respanse.data.data)
    } catch (error) {
      console.log("rh introuvable",error)
    }
  }
  const getOffre=async()=>{
    try {
      const respanse=await Api.getOffre()
      console.log("les donnes des offres",respanse.data.data)
      setOffre(respanse.data.data)
    } catch (error) {
      console.log("donner introuvable",error)
    }
  }
  useEffect(()=>{
    getCategorie()
    getRh()
    getOffre()
  },[])
  return (
   <div>
  {/* Banner Area Starts */}
  <section className="banner-area">
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-6 px-0">
          <div className="banner-bg" />
        </div>
        <div className="col-lg-6 align-self-center">
          <div className="banner-text">
            <h1>find your dream <span>job</span> with comport</h1>
            <p className="py-3">Wherein herb beginning. Moved after gathering. Sea hi crate fowl man replenish place divided likeness herb one two lnetn Winged moving saw, may over.</p>
            <a href="#" className="secondary-btn">explore now<span className="flaticon-next" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Banner Area End */}
  {/* Search Area Starts */}
  <div className="search-area">
    <div className="search-bg">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <form className="d-md-flex justify-content-between">
              <select>
                <option value="">-- Sélectionner une catégorie --</option>
                {categorie.map((i)=>(
                  <option key={i.id} value={i.id}>{i.nom}</option>))}
              </select>
              <select>
                <option value="">-- Sélectionner un lieu --</option>
                {rh.map((i)=>(
                  <option key={i.id} value={i.id}>{i.adress}</option>
                ))}
              </select>
              <input type="text" placeholder="Search Keyword" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Search Keyword'" required />
              <button type="submit" className="template-btn">find job</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Search Area End */}
  {/* Category Area Starts */}
  <section className="category-area section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-top text-center">
            <h2>Find job by category</h2>
            <p>Open lesser winged midst wherein may morning</p>
          </div>
        </div>
      </div>
      <div className="row">
        {categorie?.length>0 ?(
          categorie?.map((i)=>(<div className="col-lg-3 col-md-6">
          <div className="single-category text-center mb-4">
            <img src="assets/images/cat1.png" alt="category" />
            <h4>{i.nom}</h4>
            <h5>{i.description}</h5>
          </div>
        </div>))
        ):(<p>aucune categorie d'offre</p>)}
        
      </div>
    </div>
  </section>
  {/* Category Area End */}
  {/* Jobs Area Starts */}
  <section className="jobs-area section-padding3">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="jobs-title">
            <h2>Browse recent jobs</h2>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12">
          <div className="tab-content" id="myTabContent">
            <div className="tab-pane fade show active" id="recent" role="tabpanel" aria-labelledby="home-tab">
              <div className="single-job mb-4 d-lg-flex justify-content-between">
                <div className="job-text">
                  <h4>Assistant Executive - Production/ Quality Control</h4>
                  <ul className="mt-4">
                    <li className="mb-3"><h5><i className="fa fa-map-marker" /> new yourk, USA</h5></li>
                    <li className="mb-3"><h5><i className="fa fa-pie-chart" /> Applied Chemistry &amp; Chemical Engineering / Chemistry</h5></li>
                    <li><h5><i className="fa fa-clock-o" /> Deadline Deadline: Dec 11, 2018</h5></li>
                  </ul>
                </div>
                <div className="job-img align-self-center">
                  <img src="assets/images/job1.png" alt="job" />
                </div>
                <div className="job-btn align-self-center">
                  <a href="#" className="third-btn job-btn1">full time</a>
                  <a href="#" className="third-btn">apply</a>
                </div>
              </div>
            </div>
            {offre?.length>0?(
              offre.slice(0,8)?.map((i)=>( <div className="tab-pane fade" id="full-time" role="tabpanel" aria-labelledby="profile-tab">
              <div className="single-job mb-4 d-lg-flex justify-content-between">
                <div className="job-text">
                  <h4>{i?.titre}</h4>
                  <ul className="mt-4">
                    <li className="mb-3"><h5><i className="fa fa-map-marker" />{i.description}</h5></li>
                    <li className="mb-3"><h5><i className="fa fa-pie-chart" />{i.lieu}</h5></li>
                    <li><h5><i className="fa fa-clock-o" /> {i.datePostulationOffre}</h5></li>
                  </ul>
                </div>
                <div className="job-img align-self-center">
                  <img src="assets/images/job2.png" alt="job" />
                </div>
                <div className="job-btn align-self-center">
                  <a href="#" className="third-btn job-btn2">full time</a>
                  <a href="#" className="third-btn">apply</a>
                </div>
              </div>
            </div>))
            ):(<p className="text-center"> aucune offre disponible</p>)}
           
          </div>
        </div>
      </div>
      <div className="more-job-btn mt-5 text-center">
        <a href="#" className="template-btn">more job post</a>
      </div>
    </div>
  </section>
  {/* Jobs Area End */}
  {/* Newsletter Area Starts */}
  <section className="newsletter-area section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-top text-center">
            <h2>Get job information daily</h2>
            <p>Subscribe to our newsletter and get a coupon code!</p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12">
          <form action="#">
            <input type="email" placeholder="Your email here" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Your email here'" required />
            <button type="submit" className="template-btn">subscribe now</button>
          </form>
        </div>
      </div>
    </div>
  </section>
  {/* Newsletter Area End */}
  {/* Employee Area Starts */}
  <section className="employee-area section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-top text-center">
            <h2>Happy employee</h2>
            <p>Open lesser winged midst wherein may morning</p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12">
          <div className="employee-slider owl-carousel">
            <div className="single-slide d-sm-flex">
              <div className="slide-img employee1">
                <div className="hover-state">
                  <div className="hover-text text-center">
                    <h3>david aron</h3>
                    <h5>Facebook</h5>
                  </div>
                </div>
              </div>
              <div className="slide-text align-self-center">
                <i className="fa fa-quote-left" />
                <p>Appear, called day. Sixth two after eve moved called winged very heaven two lights let all third gathered.</p>
              </div>
            </div>
            <div className="single-slide d-sm-flex">
              <div className="slide-img employee2">
                <div className="hover-state">
                  <div className="hover-text text-center">
                    <h3>david aron</h3>
                    <h5>Twitter</h5>
                  </div>
                </div>
              </div>
              <div className="slide-text align-self-center">
                <i className="fa fa-quote-left" />
                <p>Appear, called day. Sixth two after eve moved called winged very heaven two lights let all third gathered.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Employee Area End */}
  {/* News Area Starts */}
  <section id="blog" className="news-area section-padding3">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-top text-center">
            <h2>Company latest news</h2>
            <p>Open lesser winged midst wherein may morning</p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-4 col-md-6">
          <div className="single-news mb-5 mb-lg-0">
            <div className="news-img news-img1" />
            <div className="news-tag">
              <ul className="my-4">
                <li><h5><i className="fa fa-calendar-o" /> 20th sep, 2018</h5></li>
                <li className="separator mx-2"><span /></li>
                <li><h5><i className="fa fa-folder-open-o" /> company</h5></li>
              </ul>
            </div>
            <div className="news-title">
              <h4><a href="#">Lime recalls electric scooters over battery fire.</a></h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="single-news mb-5 mb-lg-0">
            <div className="news-img news-img2" />
            <div className="news-tag">
              <ul className="my-4">
                <li><h5><i className="fa fa-calendar-o" /> 18th sep, 2018</h5></li>
                <li className="separator mx-2"><span /></li>
                <li><h5><i className="fa fa-folder-open-o" /> company</h5></li>
              </ul>
            </div>
            <div className="news-title">
              <h4><a href="#">Apple resorts to promo deals trade to boost</a></h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="single-news">
            <div className="news-img news-img3" />
            <div className="news-tag">
              <ul className="my-4">
                <li><h5><i className="fa fa-calendar-o" /> 25th sep, 2018</h5></li>
                <li className="separator mx-2"><span /></li>
                <li><h5><i className="fa fa-folder-open-o" /> company</h5></li>
              </ul>
            </div>
            <div className="news-title">
              <h4><a href="#">Lime recalls electric scooters over battery fire.</a></h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* News Area End */}
  {/* Download Area Starts */}
  <section className="download-area section-padding">
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-6">
          <div className="download-text">
            <h2>Download the app your mobile today</h2>
            <p className="py-3">Light earth also land can't. May you midst shall lights blessed in lights Have gathered image morning blessed grass him. Appear female rule all seas she'd winged</p>
            <div className="download-button d-sm-flex flex-row justify-content-start">
              <div className="download-btn mb-3 mb-sm-0 flex-row d-flex">
                <i className="fa fa-apple" aria-hidden="true" />
                <a href="#">
                  <p>
                    <span>Available</span> <br />
                    on App Store
                  </p>
                </a>
              </div>
              <div className="download-btn dark flex-row d-flex">
                <i className="fa fa-android" aria-hidden="true" />
                <a href="#">
                  <p>
                    <span>Available</span> <br />
                    on Play Store
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 pr-0">
          <div className="download-img" />
        </div>
      </div>
    </div>
  </section>
  {/* Download Area End */}
</div>

  )
}

export default Layout
