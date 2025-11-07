import React from 'react'
import { Link } from 'react-router-dom'

function JobSearche() {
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
            <h2>Job Search</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  {/* Header Area End */}
  {/* Search Area Starts */}
  <div className="search-area">
    <div className="search-bg">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <form  className="d-md-flex justify-content-between">
              <select>
                <option value={1}>All Category</option>
                <option value={2}>Part Time</option>
                <option value={3}>Full Time</option>
                <option value={4}>Remote</option>
                <option value={5}>Office Job</option>
              </select>
              <select>
                <option value={1}>Select Location</option>
                <option value={2}>Dhaka</option>
                <option value={3}>Rajshahi</option>
                <option value={4}>Barishal</option>
                <option value={5}>Noakhali</option>
              </select>
              <input type="text" placeholder="Search Keyword" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Search Keyword'" required />
              <button type="submit" className="template-btn">find job</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-lg-12 text-center mt-5">
          <span>49 Results found for “Telecommunication”</span>
        </div>
      </div>
    </div>
  </div>
  {/* Search Area End */}
  {/* Jobs Area Starts */}
  <section className="jobs-area section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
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
              <a className="third-btn job-btn1">full time</a>
              <a className="third-btn">apply</a>
            </div>
          </div>
          <div className="single-job mb-4 d-lg-flex justify-content-between">
            <div className="job-text">
              <h4>Asst. Manager, Production (Woven Dyeing)</h4>
              <ul className="mt-4">
                <li className="mb-3"><h5><i className="fa fa-map-marker" /> new yourk, USA</h5></li>
                <li className="mb-3"><h5><i className="fa fa-pie-chart" /> Applied Chemistry &amp; Chemical Engineering / Chemistry</h5></li>
                <li><h5><i className="fa fa-clock-o" /> Deadline Deadline: Dec 11, 2018</h5></li>
              </ul>
            </div>
            <div className="job-img align-self-center">
              <img src="assets/images/job2.png" alt="job" />
            </div>
            <div className="job-btn align-self-center">
              <a className="third-btn job-btn2">full time</a>
              <a className="third-btn">apply</a>
            </div>
          </div>
          <div className="single-job mb-4 d-lg-flex justify-content-between">
            <div className="job-text">
              <h4>Deputy Manager/ Assistant Manager - Footwear</h4>
              <ul className="mt-4">
                <li className="mb-3"><h5><i className="fa fa-map-marker" /> new yourk, USA</h5></li>
                <li className="mb-3"><h5><i className="fa fa-pie-chart" /> Applied Chemistry &amp; Chemical Engineering / Chemistry</h5></li>
                <li><h5><i className="fa fa-clock-o" /> Deadline Deadline: Dec 11, 2018</h5></li>
              </ul>
            </div>
            <div className="job-img align-self-center">
              <img src="assets/images/job3.png" alt="job" />
            </div>
            <div className="job-btn align-self-center">
              <a className="third-btn job-btn3">full time</a>
              <a className="third-btn">apply</a>
            </div>
          </div>
          <div className="single-job mb-4 d-lg-flex justify-content-between">
            <div className="job-text">
              <h4>R&amp;D Manager (Technical Lab Department)</h4>
              <ul className="mt-4">
                <li className="mb-3"><h5><i className="fa fa-map-marker" /> new yourk, USA</h5></li>
                <li className="mb-3"><h5><i className="fa fa-pie-chart" /> Applied Chemistry &amp; Chemical Engineering / Chemistry</h5></li>
                <li><h5><i className="fa fa-clock-o" /> Deadline Deadline: Dec 11, 2018</h5></li>
              </ul>
            </div>
            <div className="job-img align-self-center">
              <img src="assets/images/job4.png" alt="job" />
            </div>
            <div className="job-btn align-self-center">
              <a className="third-btn job-btn4">full time</a>
              <a className="third-btn">apply</a>
            </div>
          </div>
          <div className="single-job d-lg-flex justify-content-between">
            <div className="job-text">
              <h4>Manager/ Asst. Manager (Quality Assurance)</h4>
              <ul className="mt-4">
                <li className="mb-3"><h5><i className="fa fa-map-marker" /> new yourk, USA</h5></li>
                <li className="mb-3"><h5><i className="fa fa-pie-chart" /> Applied Chemistry &amp; Chemical Engineering / Chemistry</h5></li>
                <li><h5><i className="fa fa-clock-o" /> Deadline Deadline: Dec 11, 2018</h5></li>
              </ul>
            </div>
            <div className="job-img align-self-center">
              <img src="assets/images/job5.png" alt="job" />
            </div>
            <div className="job-btn align-self-center">
              <a className="third-btn job-btn2">full time</a>
              <a className="third-btn">apply</a>
            </div>
          </div>
        </div>
      </div>
      <div className="more-job-btn mt-5 text-center">
        <a className="template-btn">more job post</a>
      </div>
    </div>
  </section>
  {/* Jobs Area End */}
</div>

  )
}

export default JobSearche
