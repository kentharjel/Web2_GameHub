import React from 'react';
import { motion } from 'framer-motion';

function Register() {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center bg-black p-0 overflow-hidden">
      <div className="row w-100 h-100 m-0 flex-row-reverse">
        
        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="col-lg-5 d-flex align-items-center justify-content-center bg-black px-4 px-md-5"
        >
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <div className="mb-5">
              <h2 className="display-5 fw-black text-white text-uppercase mb-2" style={{ letterSpacing: '-2px' }}>
                Join the <span className="text-primary">Elite.</span>
              </h2>
              <p className="text-secondary small fw-bold text-uppercase tracking-widest">Begin your recruitment process</p>
            </div>

            <form>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <label className="text-uppercase small fw-black text-secondary mb-2">Username</label>
                  <input type="text" className="form-control bg-dark border-0 text-white rounded-0 py-3 shadow-none" placeholder="GamerTag" />
                </div>
                <div className="col-md-6 mb-4">
                  <label className="text-uppercase small fw-black text-secondary mb-2">Region</label>
                  <select className="form-select bg-dark border-0 text-white rounded-0 py-3 shadow-none">
                    <option>NA</option>
                    <option>EU</option>
                    <option>ASIA</option>
                  </select>
                </div>
              </div>
              <div className="mb-4">
                <label className="text-uppercase small fw-black text-secondary mb-2">Email Address</label>
                <input type="email" className="form-control bg-dark border-0 text-white rounded-0 py-3 shadow-none" placeholder="recruits@elite.com" />
              </div>
              <div className="mb-4">
                <label className="text-uppercase small fw-black text-secondary mb-2">Password</label>
                <input type="password" className="form-control bg-dark border-0 text-white rounded-0 py-3 shadow-none" placeholder="Minimum 8 characters" />
              </div>
              
              <button className="btn btn-primary w-100 rounded-0 py-3 fw-black text-uppercase mb-4">
                Establish Identity
              </button>

              <div className="text-center text-secondary small">
                Already registered? <a href="/login" className="text-primary fw-bold text-decoration-none border-bottom border-primary pb-1">Login here</a>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Left Side: Visual Graphic (Mirrored) */}
        <div className="col-lg-7 d-none d-lg-block p-0">
          <div className="h-100 w-100 position-relative" style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2000&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'polygon(0% 0%, 85% 0%, 100% 100%, 0% 100%)'
          }}>
            <div className="position-absolute w-100 h-100" style={{ background: 'linear-gradient(to left, #000, transparent)' }}></div>
            <div className="position-absolute bottom-0 end-0 p-5 text-end">
              <h3 className="text-white fw-black display-4 opacity-25">NEW SQUAD // REGISTER</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;