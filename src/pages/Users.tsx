import { useEffect, useState } from "react";
import api from "../api/api";

type User = {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
};

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  const deleteUser = async (id: string) => {
    if (!window.confirm("¿Eliminar este usuario?")) return;

    await api.delete(`/users/${id}`);

    setUsers(users.filter((u: any) => u._id !== id));
  };

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Usuarios Registrados</h2>

      <div className="card shadow-sm">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Fecha</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="text-end">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteUser(u._id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
