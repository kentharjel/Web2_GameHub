import React from 'react';
import { motion } from 'framer-motion';

function Home() {
  const games = [
    { id: 1, name: "Wuthering Waves", genre: "Open World / RPG", rating: "4.9", image: "https://wutheringwaves.kurogames.com/website-preface/assets/bg_main-bb913f4d.webp" },
    { id: 2, name: "Valorant", genre: "Tactical / Shooter", rating: "4.8", image: "https://i.pinimg.com/736x/54/07/cd/5407cd7d9b10d751ebdbdd869e5a03dd.jpg" },
    { id: 3, name: "Counter Strike 2", genre: "Competitive / FPS", rating: "5.0", image: "https://i.pinimg.com/564x/be/eb/94/beeb9434f93e0010c85f3488a6bc6565.jpg" },
    { id: 4, name: "Sekiro: Shadows Die Twice", genre: "Action / Souls", rating: "4.7", image: "https://i.pinimg.com/736x/e1/52/cb/e152cbff0556bc2382ab0ae001d0a342.jpg" }
  ];

  // Animation Variants for the Cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="container-fluid px-0 bg-black text-white overflow-hidden">
      
      {/* 1. HERO SECTION - Alignment Maintained */}
      <section className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="row w-100 mx-0 align-items-center justify-content-center" style={{ maxWidth: '1400px' }}>
          
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="col-lg-5 ps-lg-5 py-2"
          >
            <div className="mb-3 text-center text-lg-start">
              <span className="badge rounded-pill bg-primary px-3 py-2 text-uppercase fw-bold tracking-widest" style={{ fontSize: '0.7rem' }}>
                New Season Live
              </span>
            </div>
            <h1 className="display-2 fw-black mb-3 lh-1 text-uppercase text-center text-lg-start" style={{ letterSpacing: '-3px' }}>
              GAMING <br />
              <span className="text-primary" style={{ textShadow: '0 0 20px rgba(13, 110, 253, 0.4)' }}>EVOLVED.</span>
            </h1>
            <p className="fs-5 text-secondary mb-4 opacity-75 text-center text-lg-start mx-auto mx-lg-0" style={{ maxWidth: '420px' }}>
              Stop playing. Start competing. Join the elite hub where champions are born.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <button className="btn btn-primary btn-lg px-4 py-3 rounded-0 fw-bold text-uppercase shadow-lg" style={{ minWidth: '160px' }}>Play Now</button>
              <button className="btn btn-outline-light btn-lg px-4 py-3 rounded-0 fw-bold text-uppercase" style={{ minWidth: '160px' }}>Explore</button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="col-lg-6 px-0 d-none d-lg-block"
          >
             <div className="position-relative" 
                  style={{ 
                    height: '450px', 
                    clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    marginLeft: '-20px'
                  }}>
               <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop" 
                alt="Hero"
                className="w-100 h-100 object-fit-cover shadow-lg"
                style={{ filter: 'brightness(0.8)' }}
               />
               <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(90deg, #000 0%, transparent 20%)' }}></div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRENDING SECTION - Hover Effects Restored */}
      <section className="py-5 ps-md-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="ps-lg-5 mb-5 border-start border-primary border-4 ms-2 ms-lg-0"
        >
          <h2 className="display-4 fw-bold mb-0 text-uppercase ms-3 text-white">Trending <span className="text-primary">Games</span></h2>
          <p className="text-secondary small text-uppercase tracking-widest mt-1 ms-3 opacity-50">Most active communities</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="row g-0"
        >
          {games.map((game) => (
            <motion.div className="col-sm-6 col-xl-3" key={game.id} variants={itemVariants}>
              <div className="d-flex flex-column h-100 bg-black overflow-hidden shadow-hover" style={{ minHeight: '520px' }}>
                
                {/* Image Area with Zoom/Color Hover */}
                <div className="flex-grow-1 overflow-hidden position-relative" style={{ backgroundColor: '#000' }}>
                  <img 
                    src={game.image} 
                    className="w-100 h-100 object-fit-cover d-block" 
                    alt={game.name}
                    style={{ 
                      filter: 'grayscale(100%) brightness(0.7)', 
                      transition: 'transform 0.6s cubic-bezier(0.33, 1, 0.68, 1), filter 0.6s ease' 
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.filter = 'grayscale(0%) brightness(1)';
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.filter = 'grayscale(100%) brightness(0.7)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                  <div className="position-absolute bottom-0 start-0 w-100 h-25" style={{ background: 'linear-gradient(to top, #000, transparent)', marginBottom: '-1px' }}></div>
                </div>

                {/* Text Area */}
                <div className="p-4 bg-black" style={{ minHeight: '160px', zIndex: 1 }}>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="fw-black text-uppercase mb-0 text-white" 
                        style={{ 
                          letterSpacing: '-0.5px', 
                          height: '3rem', 
                          overflow: 'hidden', 
                          display: '-webkit-box', 
                          WebkitLineClamp: 2, 
                          WebkitBoxOrient: 'vertical' 
                        }}>
                      {game.name}
                    </h5>
                    <span className="text-primary fw-bold ms-2">★ {game.rating}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="small text-secondary fw-bold text-uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>
                      {game.genre}
                    </span>
                    <button className="btn btn-link text-white p-0 fw-bold text-decoration-none small border-bottom border-primary pb-1 rounded-0">
                      ENTER →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. CTA SECTION */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-primary py-5 px-md-5 mt-5"
      >
        <div className="row align-items-center ps-lg-5 py-5 w-100 mx-0 text-center text-lg-start">
          <div className="col-lg-8">
            <h2 className="display-2 fw-black text-white text-uppercase mb-0">Join the Elite Hub.</h2>
            <p className="fs-4 text-white-50 mb-lg-0">Register to track your stats and climb the ranks.</p>
          </div>
          <div className="col-lg-4 text-lg-end mt-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-dark btn-lg px-5 py-3 rounded-0 fw-bold text-uppercase shadow-lg border-0" 
              style={{ backgroundColor: '#000', color: '#fff' }}
            >
              Register Now
            </motion.button>
          </div>
        </div>
      </motion.section>

    </div>
  );
}

export default Home;