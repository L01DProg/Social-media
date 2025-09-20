import React, { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("username", data.user.username);
        localStorage.setItem("userId", data.user.id);
        setMessage(data.message || "Login Successfully");
        console.log("Login successful!");

        navigate("/posts");
      } else {
        setError(data.detail || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Failed to fetch:", err);
      setError("Failed to connect to the server. Please try again later.");
    }
  };

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#B6CEB4" }}
    >
      <div
        className="p-5 border rounded-3 shadow"
        style={{ minWidth: "400px" }}
      >
        <h1 className="text-center mb-4">Sign In</h1>
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}{" "}
          {message && (
            <div className="alert alert-success text-center" role="alert">
              {message}
            </div>
          )}
          <div className="mb-4">
            <label htmlFor="usernameInput" className="form-label fs-5">
              Username
            </label>
            <input
              type="text"
              className="form-control form-control-lg fw-light"
              id="usernameInput"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="passwordInput" className="form-label fs-5">
              Password
            </label>
            <input
              type="password"
              className="form-control form-control-lg"
              id="passwordInput"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn  btn-lg"
              style={{ backgroundColor: "#D9E9CF" }}
            >
              Login
            </button>
            <div className="d-flex justify-content-center">
              <Link>Forget Password?</Link>
            </div>
          </div>
          <div className="d-grid gap-2">
            <button
              className="btn  btn-lg custom-button mt-2"
              style={{ backgroundColor: "#96A78D" }}
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
