import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const userLoggedIn = localStorage.getItem("userLoggedIn") === "1";

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        Clínica Medicina China
      </Link>

      <button
        className="btn btn-outline-light ms-3"
        onClick={() => {
          userLoggedIn ? localStorage.setItem("userLoggedIn", "0") : null;

          navigate("/auth");
        }}
      >
        {userLoggedIn ? "Logout" : "Login / Register"}
      </button>
    </nav>
  );
};

export default Navbar;
