import axios from "axios";

const Axios = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

Axios.interceptors.request.use((config) => {
    // config.method = "POST"
    // console.log(config);
    const token = localStorage.getItem("token")
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`
    }
    return config
}, (error) => {
    return error
})

export default Axios