import React from "react";
import { PERMISSIONS } from "../utils/permissons";
import RoleBadge from "../components/RoleBadge";
import ProtectedRoute from "../components/ProtectedRoute";

const AdminPanel = () => {
  return (
    <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_USERS}>
      <div className="p-6">
        <RoleBadge />
        <h2 className="text-2xl font-bold mt-4">Admin Panel</h2>
        <p className="mt-2">Only Admins can manage users here 👑</p>
      </div>
    </ProtectedRoute>
  );
};

export default AdminPanel;
