import { useState } from 'react'
import AuthService from '../services/AuthService'
import { useNavigate } from 'react-router-dom';

//Simple styling, will add this to styles.css later
const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  width: '300px',
  margin: '100px auto',
  padding: '20px',
  border: '1px solid #ccc',
  borderRadius: '8px'
}
const inputStyle = {
  margin: '10px 0',
  padding: '8px',
  fontSize: '16px'
}
const buttonStyle = {
  margin: '10px 0',
  padding: '10px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
}

function LoginPage() {
    //1. Hooks for managing state and navigation
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    //2. Handle form submission
    const handleLogin = async (e) => {
        e.preventDefault(); //Prevent page reload
        setError(''); //clear previous errors

        try {
            // 3. Call the AuthService login method
            const response = await AuthService.login(username, password);

            // 4. On Success: Save the token and navigate
            if(response.data.token) {
                localStorage.setItem('token', response.data.token);
                // TODO - Create /dashboard route after login
                //For now, just log success
                console.log('Login successful, Token saved');
                alert('Login Successful! You will be redirected to dashboard.');
                //navigate('/dashboard'); - TODO
            }
        } catch (err) {
            // 5. On failure- show an error message
            setError('Login Failed. Please check your username and password');
            console.error('Login error:', err);
        }
    };

    return (
        <div style={formStyle}>
            <form onSubmit={handleLogin}>
                <h2>Login</h2>
                {error && <p style={{color:'red'}}>{error}</p>}
                <div>
                  <input
                    type="text"
                    placeholder="Username"
                    style={inputStyle}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    />
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    style={inputStyle}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" style={buttonStyle}>Login</button>
            </form>
        </div>
    )
}

export default LoginPage;