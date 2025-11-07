import React from 'react'
import { Link } from 'react-router-dom'

function PricingPlan() {
  return (
    <div>
  {/* Header Area Starts */}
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
            <h2>Pricing Plan</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  {/* Header Area End */}
  {/* Pricing Table Starts */}
  <section className="pricing-table section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-top text-center">
            <h2>Perfect pricing plan</h2>
            <p>gormless cheeky bugger he nicked it golly gosh a arse show off show off</p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-4">
          <div className="single-table text-center mb-4 mb-md-0">
            <div className="table-top">
              <h3>basic</h3>
              <i className="fa fa-home" />
            </div>
            <ul className="my-5">
              <li className="mb-2">Email Marketing</li>
              <li className="mb-2">Email Builder</li>
              <li className="mb-2">Client Testing</li>
              <li className="mb-2">Multiple Email Support</li>
              <li className="mb-2">Email Read Recepient</li>
              <li>User Free</li>
            </ul>
            <a  className="template-btn">Buy now</a>
          </div>
        </div>
        <div className="col-md-4">
          <div className="single-table text-center mb-4 mb-md-0">
            <div className="table-top">
              <h3>standard</h3>
              <i className="fa fa-home" />
            </div>
            <ul className="my-5">
              <li className="mb-2">Email Marketing</li>
              <li className="mb-2">Email Builder</li>
              <li className="mb-2">Client Testing</li>
              <li className="mb-2">Multiple Email Support</li>
              <li className="mb-2">Email Read Recepient</li>
              <li>User Free</li>
            </ul>
            <a className="template-btn">Buy now</a>
          </div>
        </div>
        <div className="col-md-4">
          <div className="single-table text-center">
            <div className="table-top">
              <h3>premium</h3>
              <i className="fa fa-building-o" />
            </div>
            <ul className="my-5">
              <li className="mb-2">Email Marketing</li>
              <li className="mb-2">Email Builder</li>
              <li className="mb-2">Client Testing</li>
              <li className="mb-2">Multiple Email Support</li>
              <li className="mb-2">Email Read Recepient</li>
              <li>User Free</li>
            </ul>
            <a className="template-btn">Buy now</a>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Pricing Table End */}
  {/* Pricing Box Starts */}
  <div className="pricing-box section-padding3">
    <div className="container">
      <div className="row">
        <div className="col-md-6">
          <div className="single-box1 text-center mb-4 mb-md-0">
            <h3>submit resume today</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.</p>
            <a href="#" className="template-btn">submit your cv</a>
          </div>
        </div>
        <div className="col-md-6">
          <div className="single-box2 text-center">
            <h3>post a new job now!</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.</p>
            <a className="template-btn">post a job</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Pricing Box End */}
</div>

  )
}

export default PricingPlan
