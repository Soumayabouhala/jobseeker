import AxiosContext from "./AxiosContext";
const getCategorie=()=>{
    return AxiosContext.get("/categorieDoffre/getall")
}
const getRh=()=>{
    return AxiosContext.get("/rh/getall")
}
const login=(data)=>{
    return AxiosContext.post("/user/login",data)
}
const registreCondidat = (formData) => {
  return AxiosContext.post("/condidat/add", formData, {
    headers: { "Content-Type": "multipart/form-data" } // les donnes en form data
  })
}
const registreRh = (formData) => {
  return AxiosContext.post("/rh/add", formData, {
    headers: { "Content-Type": "multipart/form-data" } // les donnes en form data
  })
}
const resetPassword=(password,token)=>{
  return AxiosContext.post(`/user/resetpassword/${token}`,password)
}
const forgetPassword=(data)=>{
    return AxiosContext.post("/user/forgetpassword",data)
}
const getOffre=()=>{
  return AxiosContext.get("/offre/getall")
}
const updateProfileCondidat=(id,data)=>{
  return AxiosContext.put(`/condidat/update/${id}`,data,{
    headers: { "Content-Type": "multipart/form-data" }
  })
}
const updatePasswordCondidat=(id,passwords)=>{
    return AxiosContext.put(`/user/updatepassword/${id}`,{
        password:passwords.password,
        newpassword:passwords.password
    })
}
const createOffre=(data)=>{
  return AxiosContext.post("/offre/add",data)
}
const updateOffre=(id,data)=>{
  return AxiosContext.put(`/offre/update/${id}`,data)
}
const deleteOffre=(id)=>{
  return AxiosContext.delete(`/offre/delete/${id}`)
}
const getCondidatures=(offreDemploiId)=>{
  return AxiosContext.get(`/condidature/offre/${offreDemploiId}` , {
    headers: {
  Authorization: `Bearer ${localStorage.getItem("token")}`,
  "Content-Type": "multipart/form-data"}}) 
}
const postuler=(offreDemploiId,formData)=>{
  return AxiosContext.post(`/condidature/postuler/${offreDemploiId}` , formData , {
    headers: {
  Authorization: `Bearer ${localStorage.getItem("token")}`,
  "Content-Type": "multipart/form-data"}
    }) 
}
export default {getCategorie,getRh,login,registreCondidat,registreRh,resetPassword,forgetPassword,getOffre
  ,updateProfileCondidat,updatePasswordCondidat,createOffre,updateOffre,deleteOffre,getCondidatures,postuler}