import axios from "axios";

// New Axios instance with a base URL
const apiClient = axios.create({
    baseURL: 'http://localhost:8080/api', //Springboot API base url
    headers: {
        "Content-Type": "application/json"
    }
});

/**
 * Axios "Interceptor" is the most important part for JWT,
 * This code will run BEFORE every single API request is sent
 */
apiClient.interceptors.request.use(
    (config) => {
        //1. Get the token from localStorage (We will save it there after login)
        const token = localStorage.getItem('token');

        //2. If the token exists, add it to the authorization header
        if(token){
            config.headers['Authorization'] = `Bearer ${token}`
        }
        return config; // Continue with the request
    },
    (error) => {
        // Handle request error
        return Promise.reject(error);
    }
);

export default apiClient;