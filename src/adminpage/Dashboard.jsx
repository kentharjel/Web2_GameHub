import React from 'react';
import { motion } from 'framer-motion';

function Dashboard() {
  const stats = [
    { label: 'Total Players', value: '12,842', change: '+12%', color: 'text-primary' },
    { label: 'Active Matches', value: '432', change: 'Live', color: 'text-success' },
    { label: 'Server Load', value: '64%', change: 'Optimal', color: 'text-warning' },
    { label: 'Revenue', value: '$42.5K', change: '+8%', color: 'text-primary' },
  ];

  const liveMatches = [
    { id: '#M-20941', name: "WUTHERING WAVES", players: "8/10", status: "IN PROGRESS", platform: "PC/MOBILE" },
    { id: '#M-20942', name: "VALORANT", players: "10/10", status: "IN PROGRESS", platform: "PC" },
    { id: '#M-20943', name: "COUNTER STRIKE 2", players: "5/10", status: "WAITING", platform: "PC" },
    { id: '#M-20944', name: "APEX LEGENDS", players: "58/60", status: "IN PROGRESS", platform: "CROSSPLAY" },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } }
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
          System <span className="text-primary">Overview.</span>
        </h1>
        <p className="text-secondary small text-uppercase tracking-widest opacity-50">Operational Status: Nominal</p>
      </motion.div>

      {/* STATS GRID */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="row g-4 mb-5"
      >
        {stats.map((stat, index) => (
          <motion.div className="col-md-6 col-xl-3" key={index} variants={itemVariants}>
            <div className="bg-dark border-start border-primary border-3 p-4 shadow-sm h-100" style={{ backgroundColor: '#0A0A0A' }}>
              <p className="small text-secondary fw-bold text-uppercase mb-1" style={{ fontSize: '0.7rem' }}>{stat.label}</p>
              <div className="d-flex align-items-end gap-2">
                <h2 className="fw-black mb-0 text-white">{stat.value}</h2>
                <span className={`${stat.color} small fw-bold pb-1`} style={{ fontSize: '0.8rem' }}>{stat.change}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="row g-4">
        {/* LIVE MATCH FEED */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-lg-8"
        >
          <div className="bg-black border border-dark p-4 h-100">
            <h5 className="fw-black text-uppercase mb-4 text-white">Live Match Feed</h5>
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle border-dark">
                <thead>
                  <tr className="text-secondary small text-uppercase" style={{ fontSize: '0.7rem' }}>
                    <th>Match ID</th>
                    <th>Game Title</th>
                    <th>Platform</th>
                    <th>Players</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody className="small">
                  {liveMatches.map((match, idx) => (
                    <motion.tr 
                      key={match.id} 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + (idx * 0.1) }}
                      className="border-dark"
                    >
                      <td className="text-secondary mono">{match.id}</td>
                      <td className="text-primary fw-black text-uppercase">{match.name}</td>
                      <td className="text-secondary small">{match.platform}</td>
                      <td className="text-white fw-bold">{match.players}</td>
                      <td>
                        <span className={`badge rounded-0 px-3 py-2 ${match.status === 'WAITING' ? 'bg-secondary text-dark' : 'bg-primary-subtle text-primary'}`}>
                          {match.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* SERVER STATUS CARD */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="col-lg-4"
        >
          <div className="bg-black border border-dark p-4">
            <h5 className="fw-black text-uppercase mb-4 text-white">Server Nodes</h5>
            {['North America', 'Europe', 'Asia'].map((region, idx) => (
              <div key={region} className="mb-4">
                <div className="d-flex justify-content-between mb-1 small fw-bold">
                  <span className="text-secondary text-uppercase" style={{ fontSize: '0.65rem' }}>{region}</span>
                  <span className="text-white">99.9%</span>
                </div>
                <div className="progress rounded-0 bg-dark" style={{ height: '4px' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '99%' }}
                    transition={{ duration: 1, delay: 0.8 + (idx * 0.2) }}
                    className="progress-bar bg-primary"
                  ></motion.div>
                </div>
              </div>
            ))}
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-outline-primary w-100 rounded-0 fw-bold text-uppercase mt-2 py-3" 
              style={{ fontSize: '0.8rem', letterSpacing: '1px' }}
            >
              Run Diagnostics
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;