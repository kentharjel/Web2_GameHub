import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavItem,
  CSidebarToggler,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilSpeedometer, cilUser, cilGraph, cilSettings } from '@coreui/icons';
import { motion } from 'framer-motion';

// Accept sidebarWidth as a prop from the parent
function Sidebar({ sidebarWidth }) {
  // Animation Variants
  const navContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const navItemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { duration: 0.4, ease: "easeOut" } 
    }
  };

  return (
    <CSidebar 
      className="vh-100 border-end border-dark bg-black shadow-lg position-fixed top-0 start-0"
      style={{ width: sidebarWidth, zIndex: 1030 }}
    >
      <CSidebarHeader className="border-bottom border-dark p-4">
        <CSidebarBrand className="text-decoration-none">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="display-6 fw-black text-uppercase mb-0 text-white" 
            style={{ letterSpacing: '-2px' }}
          >
            ADMIN<span className="text-primary">HUB.</span>
          </motion.h2>
        </CSidebarBrand>
      </CSidebarHeader>

      <motion.div
        variants={navContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex-grow-1"
      >
        <CSidebarNav className="p-2">
          <motion.div variants={navItemVariants}>
            <CNavItem className="mb-2">
              <NavLink 
                to="/admin/dashboard" 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center gap-3 py-3 text-uppercase fw-bold admin-nav-item ${isActive ? 'active' : 'text-secondary'}`
                }
              >
                <CIcon icon={cilSpeedometer} size="lg" />
                Dashboard
              </NavLink>
            </CNavItem>
          </motion.div>

          <motion.div variants={navItemVariants}>
            <CNavItem className="mb-2">
              <NavLink 
                to="/admin/users" 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center gap-3 py-3 text-uppercase fw-bold admin-nav-item ${isActive ? 'active' : 'text-secondary'}`
                }
              >
                <CIcon icon={cilUser} size="lg" />
                Users
              </NavLink>
            </CNavItem>
          </motion.div>

          <motion.div variants={navItemVariants}>
            <CNavItem className="mb-2">
              <NavLink 
                to="/admin/reports" 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center gap-3 py-3 text-uppercase fw-bold admin-nav-item ${isActive ? 'active' : 'text-secondary'}`
                }
              >
                <CIcon icon={cilGraph} size="lg" />
                Reports
              </NavLink>
            </CNavItem>
          </motion.div>

          <motion.div variants={navItemVariants}>
            <CNavItem className="mb-2">
              <NavLink 
                to="/admin/settings" 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center gap-3 py-3 text-uppercase fw-bold admin-nav-item ${isActive ? 'active' : 'text-secondary'}`
                }
              >
                <CIcon icon={cilSettings} size="lg" />
                Settings
              </NavLink>
            </CNavItem>
          </motion.div>
        </CSidebarNav>
      </motion.div>

      <CSidebarToggler className="d-none d-lg-flex border-top border-dark" />
    </CSidebar>
  );
}

export default Sidebar;