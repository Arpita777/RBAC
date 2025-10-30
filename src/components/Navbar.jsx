import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../utils/permissons";

const Navbar = () => {
  const { role, login, logout } = useAuth();

  return (
    <nav className="bg-gray-900 text-white flex justify-between p-4">
      <div className="space-x-4">
        <Link to="/">Dashboard</Link>
        {role === ROLES.ADMIN && <Link to="/admin">Admin</Link>}
        {role === ROLES.MANAGER && <Link to="/manager">Manager</Link>}
        {role === ROLES.EMPLOYEE && <Link to="/employee">Employee</Link>}
      </div>

      <div className="space-x-2">
        <select
          value={role}
          onChange={(e) => login(e.target.value)}
          className="text-black px-2 py-1 rounded"
        >
          {Object.values(ROLES).map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
