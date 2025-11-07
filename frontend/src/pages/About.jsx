import React from 'react'
import { Link } from 'react-router-dom'

function About() {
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
            <h2>About Us</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  {/* Header Area End */}
  {/* Team Area Starts */}
  <section className="team-area section-padding2">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-top text-center">
            <h2>Experienced mentor team</h2>
            <p>Who are in extremely love with eco friendly system.</p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-3 col-sm-6">
          <div className="single-team mb-5 mb-lg-0">
            <div className="team-footer text-center mt-4">
              <h3>ethel davis</h3>
              <h5>managing director (sales)</h5>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="single-team mb-5 mb-lg-0">
            <div className="team-footer text-center mt-4">
              <h3>rodney cooper</h3>
              <h5>creative art director (project)</h5>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="single-team mb-5 mb-sm-0">
            <div className="team-footer text-center mt-4">
              <h3>dora walker</h3>
              <h5>senior core developer</h5>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="single-team">
            <div className="team-footer text-center mt-4">
              <h3>lena keller</h3>
              <h5>creative content developer</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Team Area End */}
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
</div>

  )
}

export default About
