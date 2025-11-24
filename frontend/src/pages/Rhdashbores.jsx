import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Api from '../service/Api';

function Rhdashbores() {
  const [offres, setOffres] = useState([]);

  // Etats pour la modale
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    titre: '',
    lieu: '',
    description: '',
    datePostulation: ''
  });
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Récupérer les offres
  const getOffres = async () => {
    try {
      const response = await Api.getOffre();
      setOffres(response.data.data);
    } catch (error) {
      console.log("Données introuvables", error);
    }
  };

  useEffect(() => {
    getOffres();
  }, []);

  // Gestion des champs du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Créer une offre
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      await Api.createOffre(formData);
      setFormData({ titre:'', lieu:'', description:'', datePostulation:'' });
      setShowModal(false);
      getOffres();
    } catch (error) {
      console.log("Erreur lors de la création", error);
    }
  };

  // Modifier une offre
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await Api.updateOffre(editingId, formData);
      setShowModal(false);
      setEditingId(null);
      getOffres();
    } catch (error) {
      console.log("Erreur lors de la modification", error);
    }
  };

  // Ouvrir modale création
  const handleCreateClick = () => {
    setIsEditing(false);
    setFormData({ titre:'', lieu:'', description:'', datePostulation:'' });
    setShowModal(true);
  };

  // Ouvrir modale modification
  const handleEditClick = (offre) => {
    const { _id, ...rest } = offre;
    setFormData(rest);
    setEditingId(_id);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await Api.deleteOffre(id);
      getOffres();
    } catch (error) {
      console.log("Erreur lors de la suppression", error);
    }
  };

  const handleViewCandidatures = (id) => {
    navigate("/Listecondidature");
  };

  return (
    <div>
      {/* Header */}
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
                      <h2>Gerer les offres </h2>
                      <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
                    </div>
                  </div>
                </div>
              </div>
            </header>

      {/* Section des offres */}
      <section className="job-single-content section-padding">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Liste des offres</h3>
            <button className="template-btn" onClick={handleCreateClick}>
              Créer une Offre
            </button>
          </div>

          {offres?.length > 0 ? (
            <table className="table table-striped w-100">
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
                  <tr key={offre._id}>
                    <td>{offre.titre}</td>
                    <td>{offre.lieu}</td>
                    <td>{offre.description}</td>
                    <td>{offre.datePostulation}</td>
                    <td>
                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => handleEditClick(offre)}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger btn-sm me-2"
                        onClick={() => handleDelete(offre._id)}
                      >
                        Supprimer
                      </button>
                      <button
                        className="btn btn-info btn-sm"
                        onClick={() => handleViewCandidatures(offre._id)}
                      >
                        Voir candidatures
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center">Aucune offre disponible</p>
          )}
        </div>
      </section>

      {/* Modale unique centrée */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{isEditing ? "Modifier l'offre" : "Créer une offre"}</h3>
            <form onSubmit={isEditing ? handleEditSubmit : handleCreateSubmit}>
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
              <div className="mt-3 d-flex justify-content-end">
                <button type="submit" className="template-btn me-2">
                  {isEditing ? "Mettre à jour" : "Créer"}
                </button>
                <button
                  type="button"
                  className="template-btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Rhdashbores;
