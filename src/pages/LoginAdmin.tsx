import { useState } from "react";
import axios from "axios";

const LoginAdmin = () => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        user,
        pass,
      });

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow-lg p-4" style={{ width: "380px" }}>
        <h2 className="text-center mb-4">Login Admin</h2>

        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            className="form-control"
            onChange={(e) => setUser(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            onChange={(e) => setPass(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100" onClick={login}>
          Entrar
        </button>
      </div>
    </div>
  );
};

export default LoginAdmin;
