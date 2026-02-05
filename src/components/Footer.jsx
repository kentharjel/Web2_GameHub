function Footer() {
  return (
    <footer className="fixed-bottom" 
            style={{ 
              backgroundColor: 'rgba(15, 15, 15, 0.9)', 
              backdropFilter: 'blur(15px)', 
              borderTop: '1px solid rgba(255, 255, 255, 0.1)' 
            }}>
      <div className="container py-3">
        <div className="row align-items-center">
          
          {/* Copyright & Branding */}
          <div className="col-md-4 text-center text-md-start">
            <span className="text-white-50 small">
              © 2026 <span className="text-white fw-bold">GAMEHUB</span>. All rights reserved.
            </span>
          </div>

          {/* Secondary Links */}
          <div className="col-md-4 my-2 my-md-0">
            <ul className="list-inline mb-0 text-center">
              <li className="list-inline-item mx-2">
                <a href="#" className="text-white-50 text-decoration-none small hover-white">Privacy</a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#" className="text-white-50 text-decoration-none small hover-white">Terms</a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#" className="text-white-50 text-decoration-none small hover-white">Support</a>
              </li>
            </ul>
          </div>

          {/* Social Icons / Status Indicator */}
          <div className="col-md-4 text-center text-md-end">
            <div className="d-inline-flex align-items-center">
              <span className="badge rounded-pill bg-success me-3" style={{ fontSize: '0.6rem', padding: '0.4em 0.8em' }}>
                SERVER ONLINE
              </span>
              {/* You can add Icons here later */}
              <a href="#" className="text-white ms-2"><i className="bi bi-discord"></i></a>
              <a href="#" className="text-white ms-2"><i className="bi bi-twitter-x"></i></a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;