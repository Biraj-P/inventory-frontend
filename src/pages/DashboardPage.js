import { useNavigate } from "react-router-dom";
import AuthService from "../services/AuthService";

function DashboardPage() {
    const navigate = useNavigate();

    const handleLogout = () => {
        AuthService.logout(); // Clears the token from local storage
        navigate('/login'); // redirects to the login page
    };

    return(
        <div style={{ padding: '20px'}}>
            <h1>Inventory Dashboard</h1>
            <p>Welcome! You are logged in.</p>
            <button
             onClick={handleLogout}
             style={{ padding: '10px', backgroundColor: '#dc3545', color: 'white', border:'none', cursor:'pointer'}}
             >
                Logout
            </button>

            {/**TODO- add
             * <InventoryTable />
             * <SaleForm />
             * <AddStockForm />
             */}

        </div>
    )
}