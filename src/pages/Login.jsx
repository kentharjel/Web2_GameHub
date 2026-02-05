import React from 'react';
import { motion } from 'framer-motion';

function Login() {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center bg-black p-0 overflow-hidden">
      <div className="row w-100 h-100 m-0">
        
        {/* Left Side: Login Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="col-lg-5 d-flex align-items-center justify-content-center bg-black px-4 px-md-5"
        >
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <div className="mb-5">
              <h2 className="display-5 fw-black text-white text-uppercase mb-2" style={{ letterSpacing: '-2px' }}>
                Welcome <span className="text-primary">Back.</span>
              </h2>
              <p className="text-secondary small fw-bold text-uppercase tracking-widest">Enter your credentials to sync</p>
            </div>

            <form>
              <div className="mb-4">
                <label className="text-uppercase small fw-black text-secondary mb-2" style={{ letterSpacing: '1px' }}>Email Address</label>
                <input 
                  type="email" 
                  className="form-control bg-dark border-secondary text-white rounded-0 py-3 px-4 shadow-none" 
                  style={{ backgroundColor: '#111 !important', borderColor: 'rgba(255,255,255,0.1)' }}
                  placeholder="name@example.com"
                />
              </div>
              <div className="mb-4">
                <label className="text-uppercase small fw-black text-secondary mb-2" style={{ letterSpacing: '1px' }}>Password</label>
                <input 
                  type="password" 
                  className="form-control bg-dark border-secondary text-white rounded-0 py-3 px-4 shadow-none" 
                  style={{ backgroundColor: '#111 !important', borderColor: 'rgba(255,255,255,0.1)' }}
                  placeholder="••••••••"
                />
              </div>
              
              <button className="btn btn-primary w-100 rounded-0 py-3 fw-black text-uppercase mb-4 shadow-lg transition-all" 
                      style={{ letterSpacing: '2px' }}>
                Initialize Session
              </button>

              <div className="text-center">
                <p className="text-secondary small">
                  New to the hub? <a href="/register" className="text-primary fw-bold text-decoration-none border-bottom border-primary pb-1">Create Account</a>
                </p>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Right Side: Visual Graphic */}
        <div className="col-lg-7 d-none d-lg-block p-0">
          <div className="h-100 w-100 position-relative" style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2000&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)'
          }}>
            <div className="position-absolute w-100 h-100" style={{ background: 'linear-gradient(to right, #000, transparent)' }}></div>
            <div className="position-absolute bottom-0 start-0 p-5">
              <h3 className="text-white fw-black display-4 opacity-25">GAME HUB // LOGIN</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;