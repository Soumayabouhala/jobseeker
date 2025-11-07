import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Api from "../service/Api";

function UpdateProfile() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    adress: "",
    tel: "",
    email: "",
    password: "",
    newpassword: "",
    cv: "",
  });

  const [condidatId, setCondidatId] = useState(null);
  const navigate = useNavigate();

  // Charger les infos du candidat depuis le localStorage
  useEffect(() => {
    const storageCondidat = localStorage.getItem("condidat");
    if (storageCondidat) {
      const condidat = JSON.parse(storageCondidat);
      setCondidatId(condidat._id);
      setFormData((prev) => ({
        ...prev,
        nom: condidat.nom,
        prenom: condidat.prenom,
        tel: condidat.tel,
        adress: condidat.adress,
        email: condidat.email,
        cv: condidat.cv,
      }));
    }
  }, []);

  // Gérer les changements des champs
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cv") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Soumission des formulaires
  const handleSubmit = async (e, type) => {
    e.preventDefault();
    try {
      if (type === "profile") {
        const data = new FormData();
        data.append("nom", formData.nom);
        data.append("prenom", formData.prenom);
        data.append("tel", formData.tel);
        data.append("adress", formData.adress);
        data.append("cv", formData.cv);

        const response = await Api.updateProfileCondidat(condidatId, data);
        console.log("Profil mis à jour :", response.data.data);
        alert("Profil mis à jour avec succès !");
      } else if (type === "password") {
        await Api.updatePasswordCondidat(condidatId, {
          password: formData.password,
          newpassword: formData.newpassword,
        });
        alert("Mot de passe modifié avec succès !");
      }
    } catch (error) {
      console.error("Erreur :", error);
      alert("Une erreur est produite lors de la mise à jour.");
    }
  };

  return (
    <div>
      {/* --- HEADER --- */}
      <header className="header-area single-page">
        <div className="header-top">
          <div className="container">
            <div className="row">
              <div className="col-lg-2">
                <div className="logo-area">
                  <a href="/">
                    <img src="assets/images/logo-light.png" alt="logo" />
                  </a>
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
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/Aboutus">About Us</Link></li>
                    <li><Link to="/Categorie">Category</Link></li>
                    <li><Link to="/Contact">Contact</Link></li>
                    <li className="menu-btn">
                      <Link to="/Login" className="login">Log in</Link>
                      <a className="template-btn">Sign up</a>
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
                <h2>Mettre à jour le profil</h2>
                <p>Modifiez vos informations personnelles et votre mot de passe</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- CONTENU --- */}
      <section className="job-single-content section-padding">
        <div className="container">
          <div className="row">
            {/* Colonne gauche - Profil */}
            <div className="col-lg-6">
              <div className="card p-4 shadow-sm">
                <h4 className="mb-4 text-center">Modifier le profil</h4>
                <form onSubmit={(e) => handleSubmit(e, "profile")}>
                  <div className="form-group mb-3">
                    <label htmlFor="nom">Nom</label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      className="form-control"
                      value={formData.nom}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="prenom">Prénom</label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      className="form-control"
                      value={formData.prenom}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="tel">Téléphone</label>
                    <input
                      type="tel"
                      id="tel"
                      name="tel"
                      className="form-control"
                      value={formData.tel}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="adress">Adresse</label>
                    <input
                      type="text"
                      id="adress"
                      name="adress"
                      className="form-control"
                      value={formData.adress}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group mb-4">
                    <label htmlFor="cv">CV (PDF ou DOC)</label>
                    <input
                      type="file"
                      id="cv"
                      name="cv"
                      className="form-control"
                      onChange={handleChange}
                    />
                  </div>
                  <button type="submit" className="template-btn w-100">
                    <i className="fas fa-save mr-2" /> Sauvegarder
                  </button>
                </form>
              </div>
            </div>

            {/* Colonne droite - Mot de passe */}
            <div className="col-lg-6">
              <div className="card p-4 shadow-sm">
                <h4 className="mb-4 text-center">Modifier le mot de passe</h4>
                <form onSubmit={(e) => handleSubmit(e, "password")}>
                  <div className="form-group mb-3">
                    <label htmlFor="password">Mot de passe actuel</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      className="form-control"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group mb-4">
                    <label htmlFor="newpassword">Nouveau mot de passe</label>
                    <input
                      type="password"
                      id="newpassword"
                      name="newpassword"
                      className="form-control"
                      value={formData.newpassword}
                      onChange={handleChange}
                    />
                  </div>
                  <button type="submit" className="template-btn w-100">
                    <i className="fas fa-key mr-2" /> Mettre à jour
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default UpdateProfile;
