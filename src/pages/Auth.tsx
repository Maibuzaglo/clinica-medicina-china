import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const userEmail = localStorage.getItem("userEmail");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState(userEmail ?? "");
  const [pass, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    try {
      if (mode === "login") {
        const res = await axios.post("http://localhost:5000/api/users/login", {
          email,
          pass,
        });

        localStorage.setItem("userToken", res.data.token);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userLoggedIn", "1");
        alert("Login exitoso");
        navigate("/");
      } else {
        await axios.post("http://localhost:5000/api/users/register", {
          name,
          email,
          pass, //
        });

        alert("Cuenta creada exitosamente");
        setMode("login");
      }
    } catch (err) {
      alert("Error: " + err);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "380px" }}>
      <h3 className="text-center mb-4">
        {mode === "login" ? "Ingresar" : "Crear cuenta"}
      </h3>

      {mode === "register" && (
        <input
          className="form-control mb-2"
          placeholder="Nombre"
          onChange={(e) => setName(e.target.value)}
        />
      )}

      <input
        value={email}
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Contraseña"
        onChange={(e) => setPassword(e.target.value)} // ← שינוי כאן
      />

      <button className="btn btn-primary w-100" onClick={submit}>
        {mode === "login" ? "Entrar" : "Registrarse"}
      </button>

      <div className="text-center mt-3">
        {mode === "login" ? (
          <>
            ¿No tienes cuenta?{" "}
            <button
              className="btn btn-link p-0"
              onClick={() => setMode("register")}
            >
              Crear cuenta
            </button>
          </>
        ) : (
          <>
            ¿Ya tienes cuenta?{" "}
            <button
              className="btn btn-link p-0"
              onClick={() => setMode("login")}
            >
              Ingresar
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Auth;
