import { Navigate } from 'react-router-dom';
import AuthService from '../services/AuthService'

function ProtectedRoute({ children }) {
    const isAuthenticated = AuthService.getCurrentUser(); //Checks if a token exists in localStorage

    if(!isAuthenticated){
        //If not authenticated, redirect to login page
        return <Navigate to="/login" replace />
    }

    //If authenticated, render the child component (e.g Dashboard page)
    return children;
}

export default ProtectedRoute;