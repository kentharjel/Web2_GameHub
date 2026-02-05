import React from 'react';
import { motion } from 'framer-motion';

function Reports() {
  const regionalReports = [
    { region: 'NORTH AMERICA', traffic: '42%', stability: 98, load: 'HIGH', color: 'text-primary' },
    { region: 'EUROPE', traffic: '28%', stability: 99, load: 'NORMAL', color: 'text-success' },
    { region: 'ASIA-PACIFIC', traffic: '30%', stability: 94, load: 'CRITICAL', color: 'text-danger' },
  ];

  const gamePerformance = [
    { name: 'Wuthering Waves', avgPing: '42ms', uptime: '100%', packetLoss: '0.01%' },
    { name: 'Valorant', avgPing: '18ms', uptime: '99.8%', packetLoss: '0.00%' },
    { name: 'Counter Strike 2', avgPing: '24ms', uptime: '99.9%', packetLoss: '0.04%' },
    { name: 'Apex Legends', avgPing: '55ms', uptime: '98.5%', packetLoss: '0.12%' },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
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
            Analytics <span className="text-primary">& Reports.</span>
          </h1>
          <p className="text-secondary small text-uppercase tracking-widest opacity-50">Data Refresh: Every 60s</p>
        </div>
        <div className="d-flex gap-2">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-outline-light rounded-0 fw-bold text-uppercase px-3 py-2" style={{ fontSize: '0.7rem' }}>Export PDF</motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-primary rounded-0 fw-bold text-uppercase px-3 py-2" style={{ fontSize: '0.7rem' }}>Generate CSV</motion.button>
        </div>
      </motion.div>

      <div className="row g-4 mb-5">
        {/* REGIONAL TRAFFIC CARD */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-xl-6"
        >
          <div className="bg-black border border-dark p-4 h-100">
            <h5 className="fw-black text-uppercase mb-4 text-white">Regional Deployment</h5>
            {regionalReports.map((item, idx) => (
              <div key={item.region} className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-white small fw-bold">{item.region}</span>
                  <span className={`small fw-black ${item.color}`}>{item.traffic} LOAD</span>
                </div>
                <div className="progress rounded-0 bg-dark" style={{ height: '8px' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: item.traffic }}
                    transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                    className={`progress-bar ${item.load === 'CRITICAL' ? 'bg-danger' : 'bg-primary'}`} 
                  ></motion.div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <span className="text-secondary" style={{ fontSize: '0.65rem' }}>Stability: {item.stability}%</span>
                  <span className="text-secondary" style={{ fontSize: '0.65rem' }}>Status: {item.load}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* PERFORMANCE METRICS CARD */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-xl-6"
        >
          <div className="bg-black border border-dark p-4 h-100">
            <h5 className="fw-black text-uppercase mb-4 text-white">Network Integrity</h5>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="row g-3">
              {['Packet Loss', 'Latency', 'Jitter', 'Uptime'].map((metric, idx) => (
                <motion.div className="col-6" key={metric} variants={itemVariants}>
                  <div className="p-3 border border-dark bg-dark bg-opacity-25">
                    <p className="text-secondary small text-uppercase mb-1" style={{ fontSize: '0.6rem' }}>{metric}</p>
                    <h3 className="fw-black mb-0 text-white">{idx === 1 ? '24ms' : idx === 3 ? '99.9%' : '0.02%'}</h3>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-4 p-3 border border-primary border-opacity-25 bg-primary bg-opacity-10"
            >
              <p className="text-primary small fw-bold mb-0">OPTIMIZATION ALERT:</p>
              <p className="text-white small mb-0 opacity-75">Asia-Pacific node experiencing unusual jitter during peak hours.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* GAME PERFORMANCE TABLE */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-black border border-dark p-4"
      >
        <h5 className="fw-black text-uppercase mb-4 text-white">Game Instance Performance</h5>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle">
            <thead>
              <tr className="text-secondary small text-uppercase" style={{ fontSize: '0.7rem' }}>
                <th className="border-dark">Game Module</th>
                <th className="border-dark">Avg Latency</th>
                <th className="border-dark">Inst. Uptime</th>
                <th className="border-dark">Packet Integrity</th>
                <th className="border-dark text-end">Health</th>
              </tr>
            </thead>
            <tbody>
              {gamePerformance.map((game, idx) => (
                <motion.tr 
                  key={game.name} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + (idx * 0.1) }}
                  className="border-dark"
                >
                  <td className="text-white fw-bold text-uppercase">{game.name}</td>
                  <td className="text-primary mono">{game.avgPing}</td>
                  <td className="text-white opacity-75">{game.uptime}</td>
                  <td className="text-secondary">{game.packetLoss}</td>
                  <td className="text-end">
                    <span className="badge rounded-0 bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3">STABLE</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

export default Reports;