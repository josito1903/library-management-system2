import axios from "axios";

const api = axios.create({
    baseURL: "https://library-management-system2-tfng.onrender.com/api", // ← only this line changes
    withCredentials: true,
});

api.interceptors.request.use(
    (config) => {
        if (config.data instanceof FormData) {
            config.headers["Content-Type"] = "multipart/form-data";
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;