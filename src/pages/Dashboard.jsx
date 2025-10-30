import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { ROLES } from '../utils/roles';
import RoleBadge from '../components/RoleBadge';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-4">Welcome, {user?.name} 👋</h1>
          <RoleBadge role={user?.role} />

          <div className="flex gap-4 mt-8 justify-center">
            {user.role === ROLES.ADMIN && (
              <Link to="/admin" className="btn bg-red-500 hover:bg-red-600">
                Admin Panel
              </Link>
            )}
            {user.role === ROLES.MANAGER && (
              <Link to="/manager" className="btn bg-green-500 hover:bg-green-600">
                Manager Panel
              </Link>
            )}
            {user.role === ROLES.USER && (
              <Link to="/user" className="btn bg-blue-500 hover:bg-blue-600">
                User Dashboard
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Dashboard;
