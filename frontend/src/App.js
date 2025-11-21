import { BrowserRouter as Router , Routes , Route } from "react-router-dom";
import Home from './pages/Home';
import Layout from './pages/Layout';
import Registre from "./pages/Registre";
import Login from "./pages/Login";
import ForgetPassword from "./pages/ForgetPassword";
import ResetPassword from "./pages/ResetPassword";
import Contacte from "./pages/Contacte";
import Categorie from "./pages/Categorie";
import JobSearche from "./pages/JobSearche";
import JobSingle from "./pages/JobSingle";
import BlogHome from "./pages/BlogHome";
import PricingPlan from "./pages/PricingPlan";
import About from "./pages/About";
import UpdateProfile from "./pages/UpdateProfile";
import Rhdashbores from "./pages/Rhdashbores";
import ListeCandidatures from "./pages/ListeCondidature";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}>
        <Route path="/" element={<Layout/>}/>
        <Route path="/Bloghome" element={<BlogHome/>}/>
        </Route>
        <Route path="/Registre" element={<Registre/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Forgetpassword" element={<ForgetPassword/>}/>
        <Route path="/Resetpassword/:token" element={<ResetPassword/>}/>
        <Route path="/Contacte" element={<Contacte/>}/>
        <Route path="/Categorie" element={<Categorie/>}/>
        <Route path="/Jobsearche" element={<JobSearche/>}/>
        <Route path="/Jobsingle" element={<JobSingle/>}/>
        <Route path="/Pricingplan" element={<PricingPlan/>}/>
        <Route path="/Aboutus" element={<About/>}/>
        <Route path="/Updateprofilecondidat" element={<UpdateProfile/>}/>
        <Route path="/Rhdashbores" element={<Rhdashbores/>}/>
        <Route path="/Listecondidature" element={<ListeCandidatures/>}/>
      </Routes>
    </Router>
  );
}

export default App;
