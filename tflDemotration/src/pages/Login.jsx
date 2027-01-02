
import Register from "./Register";
import { Link } from "react-router-dom";

function Login() {
    return (
        <div>
            <h1>Login Page</h1>

            <input type="email" placeholder="Enter Email" />
            <br /><br />

            <input type="password" placeholder="Enter Password" />
            <br /><br />

            <button>Login</button>
            
            <nav>
               
                <Link to="/register">Register</Link>
            </nav>

            
        </div>
    );
}

export default Login;