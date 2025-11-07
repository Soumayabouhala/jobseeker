import React from 'react'
import { Link } from 'react-router-dom'

function JobSingle() {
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
            <h2>Job Single</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  {/* Header Area End */}
  {/* Job Single Content Starts */}
  <section className="job-single-content section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-8">
          <div className="main-content">
            <div className="single-content1">
              <div className="single-job mb-4 d-lg-flex justify-content-between">
                <div className="job-text">
                  <h4>Assistant Executive - Production/ Quality Control</h4>
                  <ul className="mt-4">
                    <li className="mb-3"><h5><i className="fa fa-map-marker" /> new yourk, USA</h5></li>
                    <li className="mb-3"><h5><i className="fa fa-pie-chart" /> Applied Chemistry &amp; Chemical Engineering / Chemistry</h5></li>
                    <li><h5><i className="fa fa-clock-o" /> Deadline Deadline: Dec 11, 2018</h5></li>
                  </ul>
                </div>
                <div className="job-btn align-self-center">
                  <a className="forth-btn">full time</a>
                </div>
              </div>
            </div>
            <div className="single-content2 py-4">
              <h4>Senior Laravel Developer <br />It Park International, USA</h4>
              <p>Senectus non fames aenean montes fringilla. Ipsum phasellus sagittis porttitor quam malesuada montes molestie sollicitudin eleifend dis diam dapibus aenean suspendisse elit pretium, varius pharetra natoque penatibus aptent. Proin neque.</p>
            </div>
            <div className="single-content3 py-4">
              <h4>vacancy</h4>
              <span className="ml-4">03</span>
            </div>
            <div className="single-content4 py-4">
              <h4>job responsibility</h4>
              <p>Senectus non fames aenean montes fringilla. Ipsum phasellus sagittis porttitor quam malesuada montes molestie sollicitudin eleifend dis diam dapibus aenean suspendisse elit pretium, varius pharetra natoque penatibus aptent. Proin neque.</p>
              <ul>
                <li className="mb-2">Mate dropped a clanger cuppa I chinwag  one plastered cheesed.</li>
                <li className="mb-2">Mate dropped a clanger cuppa I chinwag  one plastered.</li>
                <li className="mb-2">Dropped a clanger cuppa I chinwag  one plastered chee</li>
                <li>Cuppa I chinwag  one plastered cheesed.</li>
              </ul>
            </div>
            <div className="single-content5 py-4">
              <h4>Educational Requirements</h4>
              <p>Diploma in Engineering in Computer Science &amp; Engineering, Bachelor in Engineering (BEngg) in Engineering (BEngg) in Computer Science &amp; Enginetering</p>
              <p>Skills Required: JavaScript,PHP,WordPress,HTML5 &amp; CSS3</p>
            </div>
            <div className="single-content6 py-4">
              <h4>employment status</h4>
              <span>Part Time/Full Time</span>
            </div>
            <div className="single-content7 py-4">
              <h4>other benifits</h4>
              <ul className="mt-3">
                <li className="mb-2">Mate dropped a clanger cuppa I chinwag  one plastered cheesed.</li>
                <li className="mb-2">Mate dropped a clanger cuppa I chinwag  one plastered.</li>
                <li className="mb-2">Dropped a clanger cuppa I chinwag  one plastered chee</li>
                <li>Cuppa I chinwag  one plastered cheesed.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="sidebar">
            <div className="single-item mb-4">
              <h4 className="mb-4">jobs type</h4>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Full Time</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Part Time</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between">
                <span>Internship</span>
                <span className="text-right">25 job</span>
              </a>
            </div>
            <div className="single-item mb-4">
              <h4 className="mb-4">job by location</h4>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>New York</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>California</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Swizerland</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>Canada</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between">
                <span>Sweden</span>
                <span className="text-right">25 job</span>
              </a>
            </div>
            <div className="single-item mb-4">
              <h4 className="mb-4">salary range</h4>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>$20,000-$30,000</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between mb-3">
                <span>$25,000-$45,000</span>
                <span className="text-right">25 job</span>
              </a>
              <a className="sidebar-btn d-flex justify-content-between">
                <span>$40,000-$70,000</span>
                <span className="text-right">25 job</span>
              </a>
            </div>
            <div className="single-item">
              <h4 className="mb-4">filter by salary</h4>
              <input type="text" id="range" defaultValue name="range" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Job Single Content End */}
  {/* Newsletter Area Starts */}
  <section className="newsletter-area job-single section-padding">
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
</div>

  )
}

export default JobSingle
