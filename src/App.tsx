import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import AddTreatment from "./pages/AddTreatment";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginAdmin from "./pages/LoginAdmin";
import Auth from "./pages/Auth";
import Users from "./pages/Users";
import AddPayment from "./pages/AddPayment";
import AddPatient from "./pages/AddPatient";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* דף בית פתוח לכולם */}
        <Route path="/" element={<Home />} />

        {/* לקוחות */}
        <Route path="/auth" element={<Auth />} />

        {/* דפים שדורשים התחברות לאדמין */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patients"
          element={
            <ProtectedRoute>
              <Patients />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patients/:id"
          element={
            <ProtectedRoute>
              <PatientDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patients/:id/add-treatment"
          element={
            <ProtectedRoute>
              <AddTreatment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients/:id/add-payment"
          element={
            <ProtectedRoute>
              <AddPayment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-patient"
          element={
            <ProtectedRoute>
              <AddPatient />
            </ProtectedRoute>
          }
        />

        {/* לוגין של אדמין */}
        <Route path="/admin" element={<LoginAdmin />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
