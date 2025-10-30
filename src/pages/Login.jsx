import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/roles';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState(ROLES.USER);

  const handleLogin = () => {
    login('Arpita Biswal', role);
    navigate('/dashboard');
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-xl text-center space-y-5 w-96">
        <h1 className="text-2xl font-bold text-gray-700">Login</h1>
        <select
          className="border p-2 w-full rounded"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value={ROLES.ADMIN}>Admin</option>
          <option value={ROLES.MANAGER}>Manager</option>
          <option value={ROLES.USER}>User</option>
        </select>
        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
        >
          Login as {role}
        </button>
      </div>
    </div>
  );
};

export default Login;
