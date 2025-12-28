import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Login({ setIsAuth }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNaviagte();
    const handleLogin = () => {
        if (email === "admin@masai.com" && password === "1234") {
            alert("Login Successful");
            setIsAuth(true);
            navigate("/admin");
        }else {
            alert("Wrong email or Password");
        }
    };
    return (
        <div style={{padding:20}}>
            <h2>Login</h2>
            <input type="email" 
            placeholder="Email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            />
            <br />
            <input type="Password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            <br />
            <button onClick={handleLogin}>Login</button>

        </div>
    );
}