import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const AddPatient = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const submit = async () => {
    try {
      await api.post("/patients", {
        name,
        phone,
        notes,
      });

      alert("Paciente creado correctamente");
      navigate("/patients");
    } catch (err) {
      console.error(err);
      alert("Error al crear paciente");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Añadir Paciente</h2>

      <input
        className="form-control mb-2"
        placeholder="Nombre del paciente"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Teléfono"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Notas / historial"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button className="btn btn-success w-100" onClick={submit}>
        Guardar
      </button>
    </div>
  );
};

export default AddPatient;
