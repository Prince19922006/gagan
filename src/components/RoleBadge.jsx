import React from 'react';

export default function RoleBadge({ role }) {
  const key = (role || 'Contributed').toLowerCase();
  const variant =
    key === 'led'
      ? 'role-badge--led'
      : key === 'managed'
      ? 'role-badge--managed'
      : 'role-badge--contributed';

  return <span className={`role-badge ${variant}`}>Role: {role}</span>;
}
