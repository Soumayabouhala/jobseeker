import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { logout } from '../redux/AuthSlice'

function NavBar() {
  const isAuthenticated=useSelector((state)=>state.auth.isAuthenticated)
  const dispatch=useDispatch()
  const handleLogout=()=>{
    localStorage.removeItem("user")
    dispatch(logout())
  }
  return (
    <div>
  <div className="container">
    <div className="row">
      <div className="col-lg-2">
        <div className="logo-area">
          <a href="index.html"><img src="assets/images/logo.png" alt="logo" /></a>
        </div>
      </div>
      <div className="col-lg-10">
        <div className="custom-navbar">
          <span />
          <span />
          <span />
        </div>  
        <div className="main-menu">
          <ul>
            <li className="active"><Link to="/">home</Link></li>
            <li><a href="about.html">about us</a></li>
            <li><Link to="/Categorie">category</Link></li>
            <li><a >blog</a>
              <ul className="sub-menu">
                <li><Link to="/Bloghome">Blog Home</Link></li>
                <li><Link to="/Blogdetail">Blog Details</Link></li>
              </ul>
            </li>
            <li><Link to="/Contacte">contact</Link></li>
            <li><a >pages</a>
              <ul className="sub-menu">
                <li><Link to="/Jobsearche">Job Search</Link></li>
                <li><Link to="/Jobsingle">Job Single</Link></li>
                <li><Link to="/Pricingplan">Pricing Plan</Link></li>
              </ul>
            </li>
            <li className="menu-btn">
              {isAuthenticated?(
              <a onClick={handleLogout} className="template-btn">sign up</a>
            ):(
              <>
              <Link to="/Login" className="login">log in</Link>
              <Link to="/Registre" className="registre">Registre</Link>
              </>
            )}
              
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default NavBar
