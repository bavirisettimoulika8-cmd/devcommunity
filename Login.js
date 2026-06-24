import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);

        if (data === "User Not Found") {
          alert("User Not Found ❌");
        }
        else if (data === "Wrong Password") {
          alert("Wrong Password ❌");
        }
        else {
          // User data save in localStorage
          localStorage.setItem(
            "user",
            JSON.stringify(data.user)
          );

          alert("Login Success 🚀");

          navigate("/profile");
        }
      })
      .catch(err => {
        console.log(err);
        alert("Server Error ❌");
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login Page</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;