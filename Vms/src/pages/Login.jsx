import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        if (data.role === "Admin") {
          navigate("/admin");
        } else {
          navigate("/reception");
        }
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div style={{display: "flex", justifyContent: "center", marginTop: "100px"}}>
      <div style={{border: "1px solid #ccc", padding: "20px", width: "300px"}}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{width: "100%", marginBottom: "10px"}}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{width: "100%", marginBottom: "10px"}}
        />

        <button onClick={handleLogin} style={{width: "100%"}}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;