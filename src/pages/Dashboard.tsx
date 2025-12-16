import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";

//   // בדשבורד אני משתמשת ב־useEffect כדי למשוך נתונים מהשרת,
// וב־useState כדי לשמור ספירה של מטופלים ומשתמשים.
// כך האדמין רואה תמונת מצב כללית של המערכת

const Dashboard = () => {
  const [patientsCount, setPatientsCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  useEffect(() => {
    api.get("/patients").then((res) => setPatientsCount(res.data.length));
    api.get("/users").then((res) => setUsersCount(res.data.length));
  }, []);

  return (
    <div className="container mt-5">
      {/* כותרת */}
      <h1 className="mb-4 text-center fw-bold">Panel de Administración</h1>

      {/* סטטיסטיקות */}
      <div className="row mb-5">
        <div className="col-md-6">
          <div className="card shadow-sm text-center p-4 border-0 bg-light">
            <h6 className="text-muted">Pacientes</h6>
            <h2 className="fw-bold text-primary">{patientsCount}</h2>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm text-center p-4 border-0 bg-light">
            <h6 className="text-muted">Usuarios Registrados</h6>
            <h2 className="fw-bold text-success">{usersCount}</h2>
          </div>
        </div>
      </div>

      {/* פעולות */}
      <div className="card shadow p-4 border-0">
        <h5 className="mb-3">Acciones</h5>

        <div className="d-grid gap-3">
          <Link to="/patients" className="btn btn-outline-primary">
            Ver Pacientes
          </Link>

          <Link to="/add-patient" className="btn btn-outline-success">
            Añadir Paciente
          </Link>

          <Link to="/users" className="btn btn-outline-secondary">
            Ver Usuarios Registrados
          </Link>

          <button onClick={logout} className="btn btn-outline-danger">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
