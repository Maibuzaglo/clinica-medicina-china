import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";

type Patient = {
  _id: string;
  name: string;
  phone?: string;
};

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/patients").then((res) => setPatients(res.data));
  }, []); // אני טוענת את רשימת המטופלים פעם אחת כשהדף נטען..דפנדסי אראיי כשהוא ריק

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">Pacientes</h2>

        <Link to="/add-patient" className="btn btn-success">
          ➕ Nuevo Paciente
        </Link>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Buscar paciente..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card shadow-sm">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {patients
              .filter((p) =>
                p.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.phone || "-"}</td>
                  <td className="text-end">
                    <Link
                      to={`/patients/${p._id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Ver detalles →
                    </Link>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Patients;

// //“בדף המטופלים אני משתמשת ב־useEffect כדי לטעון נתונים,
// ב־useState כדי לנהל חיפוש,
// וב־map כדי להציג רשימה דינמית שמגיעה מהשרת.”
