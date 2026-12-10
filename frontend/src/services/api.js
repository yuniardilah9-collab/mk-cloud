import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production.up.railway.app/"
});

export default api;
