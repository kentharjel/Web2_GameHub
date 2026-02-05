import React from 'react';
import { motion } from 'framer-motion';

function Navbar({ activePage }) {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Games', path: '/games' },
    { name: 'Community', path: '/community' }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top py-3" 
         style={{ 
           backgroundColor: 'rgba(5, 5, 5, 0.9)', 
           backdropFilter: 'blur(20px)', 
           borderBottom: '1px solid rgba(255, 255, 255, 0.1)' 
         }}>
      <div className="container">
        
        {/* Brand */}
        <a className="navbar-brand fw-black fs-2 d-flex align-items-center" href="/" style={{ letterSpacing: '-2px' }}>
          <span className="text-white">GAME</span>
          <span className="text-primary ms-1" style={{ textShadow: '0 0 15px rgba(13, 110, 253, 0.5)' }}>HUB</span>
        </a>

        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#gamingNavbar">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="gamingNavbar">
          <ul className="navbar-nav ms-auto align-items-center">
            {navLinks.map((link) => {
              const isActive = activePage === link.path;
              
              return (
                <li className="nav-item px-3 position-relative" key={link.name}>
                  <a 
                    className="nav-link text-uppercase fw-bold pb-2" 
                    style={{ 
                      fontSize: '0.85rem', 
                      letterSpacing: '1px',
                      color: isActive ? '#fff' : 'rgba(255,255,255,0.5)',
                      transition: 'color 0.3s ease',
                      textShadow: isActive ? '0 0 15px rgba(13, 110, 253, 0.6)' : 'none'
                    }} 
                    href={link.path}
                  >
                    {link.name}

                    {/* This is the magic part: The sliding underline */}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-underline"
                        className="position-absolute start-0 bottom-0"
                        style={{ 
                          height: '3px', 
                          width: '100%', 
                          background: '#0d6efd',
                          boxShadow: '0 0 15px #0d6efd',
                          zIndex: 1
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}

            {/* Login & Register Section */}
            <div className="d-flex align-items-center ms-lg-4 mt-4 mt-lg-0 border-lg-start ps-lg-4" style={{ borderColor: 'rgba(255,255,255,0.15)' }}>
              <li className="nav-item">
                <a className="nav-link text-uppercase fw-bold text-white me-4" 
                   style={{ fontSize: '0.8rem' }} 
                   href="/login">
                  Login
                </a>
              </li>
              <li className="nav-item">
                <motion.a 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(13, 110, 253, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  href="/register" 
                  className="btn btn-outline-primary rounded-0 px-4 py-2 fw-bold text-uppercase"
                  style={{ fontSize: '0.8rem', letterSpacing: '1.5px', color: '#fff', borderColor: '#0d6efd' }}
                >
                  Register
                </motion.a>
              </li>
            </div>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;