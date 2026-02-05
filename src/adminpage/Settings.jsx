import React from 'react';
import { motion } from 'framer-motion';

function Settings() {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };

  return (
    <div className="container-fluid p-0">
      {/* HEADER SECTION */}
      <motion.div 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="mb-5 border-start border-primary border-4 ps-4"
      >
        <h1 className="display-5 fw-black text-uppercase mb-0 text-white" style={{ letterSpacing: '-2px' }}>
          System <span className="text-primary">Configuration.</span>
        </h1>
        <p className="text-secondary small text-uppercase tracking-widest opacity-50">Manage global hub parameters</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="row g-4"
      >
        {/* LEFT COLUMN: GENERAL & SECURITY */}
        <div className="col-lg-7">
          {/* ADMIN PROFILE */}
          <motion.div variants={cardVariants} className="bg-black border border-dark p-4 mb-4">
            <h5 className="fw-black text-uppercase mb-4 text-white border-bottom border-dark pb-2">Admin Profile</h5>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="text-secondary small fw-bold text-uppercase mb-2">Display Name</label>
                <input type="text" className="form-control bg-dark border-dark text-white rounded-0 py-2" defaultValue="Admin_Alpha" />
              </div>
              <div className="col-md-6">
                <label className="text-secondary small fw-bold text-uppercase mb-2">System Email</label>
                <input type="email" className="form-control bg-dark border-dark text-white rounded-0 py-2" defaultValue="alpha@gamehub.sys" />
              </div>
            </div>
            <motion.button 
              whileHover={{ backgroundColor: '#0056b3' }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-primary rounded-0 fw-bold text-uppercase mt-4 px-4 py-2" 
              style={{ fontSize: '0.75rem' }}
            >
              Update Credentials
            </motion.button>
          </motion.div>

          {/* SECURITY SETTINGS */}
          <motion.div variants={cardVariants} className="bg-black border border-dark p-4">
            <h5 className="fw-black text-uppercase mb-4 text-white border-bottom border-dark pb-2">Security Protocol</h5>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <p className="text-white fw-bold mb-0 text-uppercase">Two-Factor Authentication</p>
                <p className="text-secondary small mb-0">Enforce 2FA for all admin-level access.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input bg-primary border-primary" type="checkbox" defaultChecked />
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div>
                <p className="text-white fw-bold mb-0 text-uppercase">Session Timeout</p>
                <p className="text-secondary small mb-0">Automatically logout after 30 minutes of inactivity.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input bg-dark border-secondary" type="checkbox" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: API & NOTIFICATIONS */}
        <div className="col-lg-5">
          {/* API KEYS */}
          <motion.div variants={cardVariants} className="bg-black border border-dark p-4 mb-4">
            <h5 className="fw-black text-uppercase mb-4 text-white">System API Keys</h5>
            <p className="text-secondary small mb-3">Use these keys to integrate with external game servers.</p>
            <div className="p-3 bg-dark border border-dark position-relative overflow-hidden">
              <motion.code 
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
                className="text-primary small"
              >
                gh_live_7721_v900a_secret_key
              </motion.code>
              <div className="mt-2">
                <button className="btn btn-link text-white p-0 small fw-bold text-decoration-none text-uppercase" style={{ fontSize: '0.65rem' }}>Regenerate Key</button>
              </div>
            </div>
          </motion.div>

          {/* NOTIFICATION HUB */}
          <motion.div variants={cardVariants} className="bg-black border border-dark p-4">
            <h5 className="fw-black text-uppercase mb-4 text-white">Notification Nodes</h5>
            {['Server Status Alerts', 'New Player Registrations', 'Revenue Milestones', 'Security Breaches'].map((notif, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                className="d-flex justify-content-between py-2 border-bottom border-dark border-opacity-25"
              >
                <span className="text-secondary small fw-bold text-uppercase">{notif}</span>
                <div className="form-check form-switch">
                  <input className="form-check-input" type="checkbox" defaultChecked={idx !== 1} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* FOOTER ACTIONS */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-5 pt-4 border-top border-dark d-flex gap-3"
      >
        <motion.button 
          whileHover={{ scale: 1.02, boxShadow: '0 0 15px rgba(13, 110, 253, 0.4)' }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-primary rounded-0 fw-bold text-uppercase px-5 py-3"
        >
          Save All Changes
        </motion.button>
        <motion.button 
          whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-outline-secondary rounded-0 fw-bold text-uppercase px-5 py-3 text-white border-dark"
        >
          Reset to Defaults
        </motion.button>
      </motion.div>
    </div>
  );
}

export default Settings;