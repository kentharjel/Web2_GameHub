import React from 'react';
import { motion } from 'framer-motion';

function Users() {
  const users = [
    { id: 'UID-8821', name: "ShadowReaper", email: "reaper@hub.com", rank: "ELITE", status: "Online", joined: "2024-01-15" },
    { id: 'UID-4412', name: "NeonViper", email: "viper.css@hub.com", rank: "PRO", status: "Offline", joined: "2024-02-01" },
    { id: 'UID-9903', name: "KuroBlade", email: "kuro@wuthering.com", rank: "ELITE", status: "Online", joined: "2024-02-10" },
    { id: 'UID-1254', name: "AceClutch", email: "ace@valorant.com", rank: "STARTER", status: "Banned", joined: "2023-11-20" },
    { id: 'UID-5561', name: "ApexPredator", email: "pred@apex.com", rank: "PRO", status: "Online", joined: "2024-03-05" },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.3, ease: "easeOut" } 
    }
  };

  return (
    <div className="container-fluid p-0">
      {/* HEADER SECTION */}
      <motion.div 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="d-flex justify-content-between align-items-end mb-5 border-start border-primary border-4 ps-4"
      >
        <div>
          <h1 className="display-5 fw-black text-uppercase mb-0 text-white" style={{ letterSpacing: '-2px' }}>
            Player <span className="text-primary">Database.</span>
          </h1>
          <p className="text-secondary small text-uppercase tracking-widest opacity-50">Total Registered: 12,842</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary rounded-0 fw-bold text-uppercase px-4 py-2" 
          style={{ fontSize: '0.8rem' }}
        >
          + Add New Player
        </motion.button>
      </motion.div>

      {/* SEARCH & FILTER BAR */}
      <motion.div 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="row g-3 mb-4"
      >
        <div className="col-md-6">
          <input 
            type="text" 
            className="form-control bg-dark border-dark text-white rounded-0 py-3 px-4" 
            placeholder="SEARCH BY UID OR USERNAME..." 
            style={{ fontSize: '0.8rem', letterSpacing: '1px' }}
          />
        </div>
        <div className="col-md-6 d-flex gap-2">
          <select className="form-select bg-dark border-dark text-white rounded-0 py-3" style={{ fontSize: '0.8rem' }}>
            <option>RANK: ALL</option>
            <option>ELITE</option>
            <option>PRO</option>
            <option>STARTER</option>
          </select>
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            className="btn btn-outline-secondary rounded-0 px-4 text-white border-dark"
          >
            FILTER
          </motion.button>
        </div>
      </motion.div>

      {/* USERS TABLE */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-black border border-dark overflow-hidden"
      >
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead className="bg-dark">
              <tr className="text-secondary small text-uppercase" style={{ fontSize: '0.7rem' }}>
                <th className="ps-4 py-3">UID</th>
                <th>Player Identity</th>
                <th>Rank</th>
                <th>Status</th>
                <th>Join Date</th>
                <th className="text-end pe-4">Tactical Actions</th>
              </tr>
            </thead>
            <motion.tbody 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="small"
            >
              {users.map((user) => (
                <motion.tr 
                  key={user.id} 
                  variants={rowVariants}
                  className="border-dark"
                >
                  <td className="ps-4 text-secondary mono" style={{ fontSize: '0.8rem' }}>{user.id}</td>
                  <td>
                    <div className="d-flex flex-column">
                      <span className="text-white fw-bold text-uppercase">{user.name}</span>
                      <span className="text-secondary" style={{ fontSize: '0.7rem' }}>{user.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`fw-bold small ${user.rank === 'ELITE' ? 'text-primary' : 'text-info'}`}>
                      {user.rank}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <motion.div 
                        animate={{ 
                          opacity: user.status === 'Online' ? [0.4, 1, 0.4] : 1 
                        }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 2 
                        }}
                        className="rounded-circle" 
                        style={{ 
                          width: '8px', 
                          height: '8px', 
                          backgroundColor: user.status === 'Online' ? '#198754' : user.status === 'Banned' ? '#dc3545' : '#6c757d',
                          boxShadow: user.status === 'Online' ? '0 0 8px #198754' : 'none'
                        }}
                      ></motion.div>
                      <span className="small fw-bold text-uppercase" style={{ fontSize: '0.7rem' }}>{user.status}</span>
                    </div>
                  </td>
                  <td className="text-secondary small">{user.joined}</td>
                  <td className="text-end pe-4">
                    <div className="d-flex justify-content-end gap-2">
                      <motion.button 
                        whileHover={{ scale: 1.05, color: '#fff', backgroundColor: 'rgba(255,255,255,0.1)' }}
                        className="btn btn-sm btn-outline-light rounded-0 border-dark py-1 px-3 fw-bold" 
                        style={{ fontSize: '0.65rem' }}
                      >
                        EDIT
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05, backgroundColor: '#dc3545', color: '#fff' }}
                        className="btn btn-sm btn-outline-danger rounded-0 border-dark py-1 px-3 fw-bold" 
                        style={{ fontSize: '0.65rem' }}
                      >
                        BAN
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

export default Users;