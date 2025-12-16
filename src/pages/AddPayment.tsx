import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const AddPayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("cash");

  const submit = async () => {
    try {
      await api.post(`/payments/by-patient/${id}`, {
        amount,
        method,
      });

      navigate(`/patients/${id}`);
    } catch (err) {
      alert("Error al guardar el pago");
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Añadir Pago</h2>

      <input
        className="form-control mb-2"
        placeholder=""
        type="number"
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        className="form-control mb-3"
        onChange={(e) => setMethod(e.target.value)}
      >
        <option value="cash">Efectivo</option>
        <option value="transfer">Transferencia</option>
        <option value="bizum">Bizum</option>
      </select>

      <button className="btn btn-success w-100" onClick={submit}>
        Guardar
      </button>
    </div>
  );
};

export default AddPayment;
