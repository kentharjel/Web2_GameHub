import React from 'react';
import { Route, Routes } from "react-router-dom";
import '@coreui/coreui/dist/css/coreui.min.css';

// Import your page components
import Dashboard from "./adminpage/Dashboard";
import Users from "./adminpage/Users";
import Reports from "./adminpage/Reports"; 
import Settings from "./adminpage/Settings";
import Sidebar from './adminpage/Sidebar';

function Admin() {
  const sidebarWidth = '260px';

  return (
    <div className="admin-wrapper bg-black min-vh-100 w-100">
      <Sidebar />

      {/* 2. MAIN CONTENT */}
      <main 
        className="flex-grow-1 min-vh-100" 
        style={{ 
          marginLeft: sidebarWidth, 
          padding: '40px' 
        }}
      >
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          
          {/* Default route for /admin */}
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default Admin;