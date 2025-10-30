import React from 'react';
import { Shield, UserCheck, User } from 'lucide-react';
import clsx from 'clsx';

const RoleBadge = ({ role }) => {
  const badgeStyles = {
    admin: 'bg-red-500/10 text-red-500 border-red-500/40',
    manager: 'bg-green-500/10 text-green-500 border-green-500/40',
    user: 'bg-blue-500/10 text-blue-500 border-blue-500/40',
  };

  const icons = {
    admin: <Shield size={16} />,
    manager: <UserCheck size={16} />,
    user: <User size={16} />,
  };

  return (
    <span
      className={clsx(
        'flex items-center gap-2 px-3 py-1 border rounded-full text-sm font-medium',
        badgeStyles[role]
      )}
    >
      {icons[role]}
      {role.charAt(0).toUpperCase() + role.slice(1)}
    </span>
  );
};

export default RoleBadge;
