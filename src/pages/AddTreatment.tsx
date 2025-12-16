import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const AddTreatment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  const submit = async () => {
    try {
      await api.post(`/treatments/${id}`, {
        type,
        description,
      });

      alert("Tratamiento agregado correctamente ");
      navigate(`/patients/${id}`);
    } catch (err) {
      alert("Error al agregar tratamiento ");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Añadir Tratamiento</h2>

      <input
        className="form-control mb-2"
        placeholder="Tipo de tratamiento"
        onChange={(e) => setType(e.target.value)}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Descripción"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="btn btn-success w-100" onClick={submit}>
        Guardar
      </button>
    </div>
  );
};

export default AddTreatment;
