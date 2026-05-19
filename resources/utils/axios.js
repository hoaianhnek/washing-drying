import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// request
// axiosInstance.interceptors.request.use(
//     (config) => {
//         const token = localStorage.getItem("token");
//         if (token) {
//             config.headers.Authorization = "Bearer " + token;
//         }
//         return config;
//     },
//     (error) => Promise.reject(error)
// );

// response
axiosInstance.interceptors.response.use(
    (response) => response.data,
    (error) => {
        console.log(error);
        return Promise.reject(error);
    }
);

export default axiosInstance;