import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import Api from '../service/Api';
import { Link, useNavigate } from 'react-router-dom';

function Rhdashbores() {
  const [offres, setOffres] = useState([])
  const navigate=useNavigate()
  const [formData, setFormData] = useState({
    titre: '',
    lieu: '',
    description: '',
    datePostulation: '',
  })
  const [editingId, setEditingId] = useState(null)
  const dispatch = useDispatch()
  const getOffres = async () => {
    try {
      const response = await Api.getOffre();
      console.log("les données des offres", response.data.data)
      setOffres(response.data.data)
    } catch (error) {
      console.log("données introuvables", error)
    }
  }
  useEffect(() => {
    getOffres()
  }, [])
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await Api.updateOffre(editingId, formData)
        setEditingId(null)
      } else {
        await Api.createOffre(formData)
      }
      setFormData({ titre: '', lieu: '', description: '', datePostulation: '' })
      getOffres(); // Refresh the list
    } catch (error) {
      console.log("Erreur lors de la création/mise à jour", error)
    }
  }
  const handleEdit = (offre) => {
    setFormData(offre)
    setEditingId(offre.id)
  }
  const handleDelete = async (id) => {
    try {
      await Api.deleteOffre(id)
      getOffres(); // Refresh the list
    } catch (error) {
      console.log("Erreur lors de la suppression", error)
    }
  }
  const handleViewCandidatures = (offreId) => {
    navigate("/Listecondidature")
  }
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
                  <span/>
                  <span/>
                  <span/>
                </div>
                <div className="main-menu main-menu-light">
                  <ul>
                    <li className="active"><Link to="/">home</Link></li>
                    <li><Link to="/Aboutus">about us</Link></li>
                    <li><Link to="/Categorie">category</Link></li>
                    <li><a>blog</a>
                    <ul className="sub-menu">
                        <li><Link to="/Bloghome">Blog Home</Link></li>
                        <li><Link to="/Blogdetail">Blog Details</Link></li>
                      </ul>
                    </li>
                    <li><Link to="/Contact">contact</Link></li>
                    <li><a>pages</a>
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
                <h2>Interface RH - Gestion des Offres</h2>
                <p>Créer et consulter les offres d'emploi</p>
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
                <h3>Créer / Modifier une Offre</h3>
                <form onSubmit={handleSubmit} className="mb-5">
                  <div className="form-group">
                    <label>Titre</label>
                    <input
                      type="text"
                      name="titre"
                      value={formData.titre}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Lieu</label>
                    <input
                      type="text"
                      name="lieu"
                      value={formData.lieu}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Date de Postulation</label>
                    <input
                      type="date"
                      name="datePostulation"
                      value={formData.datePostulation}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <button type="submit" className="template-btn">
                    {editingId ? 'Mettre à Jour' : 'Créer'} Offre
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="template-btn ml-3"
                      onClick={() => {
                        setEditingId(null)
                        setFormData({ titre: '', lieu: '', description: '', datePostulation: '' })}}>
                      Annuler</button>)}
                </form>
                <h3>Liste des offres</h3>
                {offres?.length>0?(
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Titre</th>
                        <th>Lieu</th>
                        <th>Description</th>
                        <th>Date de Postulation</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {offres.map((offre) => (
                        <tr key={offre.id}>
                          <td>{offre.titre}</td>
                          <td>{offre.lieu}</td>
                          <td>{offre.description}</td>
                          <td>{offre.datePostulation}</td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm mr-2"
                              onClick={() => handleEdit(offre)}>
                              Modifier</button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(offre.id)}>
                                Supprimer</button>
                            <button className="btn btn-info btn-sm"
                              onClick={() => handleViewCandidatures(offre.id)}>
                              Voir candidatures</button>
                          </td>
                        </tr>))}
                    </tbody>
                  </table>
                ):(<p className="text-center">Aucune offre disponible</p>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Rhdashbores
