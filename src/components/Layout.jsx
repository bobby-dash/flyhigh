import React from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold mb-4">Fly High</h1>
        <nav className="flex flex-col gap-2">
          <Link to="/">Dashboard</Link>
          <Link to="/events">Events</Link>
          <Link to="/tournaments">Tournaments</Link>
          <Link to="/groups">Groups</Link>
          <Link to="/members">Members</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/help">Help</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/notifications">Notifications</Link>
        </nav>
      </aside>
      <main className="flex-1 bg-gray-100 p-4 overflow-auto">{children}</main>
    </div>
  );
}