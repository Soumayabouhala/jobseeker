import React, { useEffect, useState } from "react";
import axios from "axios";
import Api from "../service/Api";
import { Link } from "react-router-dom";

function ListeCandidatures({ offreDemploiId }) {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCandidatures = async () => {
    try {
      const respanse=await Api.getCondidatures(offreDemploiId)

      setCandidatures(respanse.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidatures();
  }, [offreDemploiId]);

  if (loading) return <p>Chargement...</p>;

  return ( 
  <div className="bg-white shadow-md rounded-xl p-6 mt-6">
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
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Liste des Candidatures
      </h2>

      {candidatures.length === 0 ? (
        <p className="text-gray-600 italic">Aucune candidature trouvée.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-md overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-3 text-left font-semibold text-gray-700">
                  Nom
                </th>
                <th className="border p-3 text-left font-semibold text-gray-700">
                  Email
                </th>
                <th className="border p-3 text-left font-semibold text-gray-700">
                  CV
                </th>
                <th className="border p-3 text-left font-semibold text-gray-700">
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              {candidatures.map((c) => (
                <tr
                  key={c._id}
                  className="hover:bg-gray-50 transition duration-200"
                >
                  <td className="border p-3">{c.candidatId?.nom || "N/A"}</td>

                  <td className="border p-3">{c.candidatId?.email || "N/A"}</td>

                  <td className="border p-3">
                    {c.candidatId?.cv ? (
                      <a
                        href={c.candidatId.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        Voir CV
                      </a>
                    ) : (
                      <span className="text-gray-500">Non fourni</span>
                    )}
                  </td>

                  <td className="border p-3">
                    {new Date(c.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ListeCandidatures;
