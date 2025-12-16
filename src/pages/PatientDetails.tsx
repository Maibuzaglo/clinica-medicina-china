import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

const PatientDetails = () => {
  const { id } = useParams();

  const [patient, setPatient] = useState<any>(null);
  const [treatments, setTreatments] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const p = await api.get(`/patients/${id}`);
        const t = await api.get(`/treatments/by-patient/${id}`);
        const pay = await api.get(`/payments/by-patient/${id}`);

        setPatient(p.data);
        setTreatments(t.data);
        setPayments(pay.data);
      } catch (err) {
        console.error("Error loading patient details:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  if (loading) return <div className="m-4">Cargando...</div>;

  if (!patient) return <div>No se encontró el paciente.</div>;

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mb-4">
        <h3 className="fw-bold">{patient.name}</h3>
        <p className="text-muted mb-0">Teléfono: {patient.phone || "-"}</p>
      </div>

      {/* טיפולים */}
      <div className="card shadow p-4 mb-4">
        <div className="d-flex justify-content-between mb-3">
          <h5>Tratamientos</h5>
          <Link
            to={`/patients/${id}/add-treatment`}
            className="btn btn-success btn-sm"
          >
            Añadir
          </Link>
        </div>

        {treatments.length === 0 ? (
          <p className="text-muted">No hay tratamientos.</p>
        ) : (
          <ul className="list-group list-group-flush">
            {treatments.map((t) => (
              <li key={t._id} className="list-group-item">
                <strong>{t.type}</strong> —{" "}
                {new Date(t.date).toLocaleDateString()}
                {t.description && (
                  <div className="text-muted small">{t.description}</div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* תשלומים */}
      <div className="card shadow p-4">
        <div className="d-flex justify-content-between mb-3">
          <h5>Pagos</h5>
          <Link
            to={`/patients/${id}/add-payment`}
            className="btn btn-primary btn-sm"
          >
            Añadir
          </Link>
        </div>

        {payments.length === 0 ? (
          <p className="text-muted">No hay pagos.</p>
        ) : (
          <ul className="list-group list-group-flush">
            {payments.map((p) => (
              <li key={p._id} className="list-group-item">
                💵 {p.amount} € — {p.method}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PatientDetails;
