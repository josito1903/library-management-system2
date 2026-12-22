// import axios from "axios";

// const api = axios.create({
//     baseURL: "https://library-management-system2-tfng.onrender.com/api",
//     // baseURL: "http://localhost:3000/api",
//     withCredentials: true,
// });

// api.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");

//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }

//     if (config.data instanceof FormData) {
//         config.headers["Content-Type"] = "multipart/form-data";
//     }

//     return config;
// });

// export default api;


import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Let Axios automatically set multipart boundaries.
    // Do not manually set Content-Type here.

    return config;
});

export default api;