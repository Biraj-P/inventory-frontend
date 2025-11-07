import apiClient from "./api";

const login = (username,password) => {
    return apiClient.post('/auth/login', {
        username,
        password
    });
};

const register = (username, password) => {
    return apiClient.post('/auth/register', {
        username,
        password
    });
};

const logout = () => {
    // Just remove the token from local storage
    localStorage.removeItem('token');
    // Remove other user info also(maybe I will store it later)
};

// Function to get current user from the token
// Simplified version(for real app i need to decode the JWT)
const getCurrentUser = () => {
    return localStorage.getItem('token'); //For now, just checking if the token exists
};

export default {
    login,
    register,
    logout,
    getCurrentUser
};