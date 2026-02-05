import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Games() {
  const [activeFilter, setActiveFilter] = useState('All');

  const allGames = [
    { id: 1, name: "Wuthering Waves", genre: "RPG", rating: "4.9", image: "https://wutheringwaves.kurogames.com/website-preface/assets/bg_main-bb913f4d.webp" },
    { id: 2, name: "Valorant", genre: "Shooter", rating: "4.8", image: "https://i.pinimg.com/736x/54/07/cd/5407cd7d9b10d751ebdbdd869e5a03dd.jpg" },
    { id: 3, name: "Counter Strike 2", genre: "Shooter", rating: "5.0", image: "https://i.pinimg.com/564x/be/eb/94/beeb9434f93e0010c85f3488a6bc6565.jpg" },
    { id: 4, name: "Sekiro: Shadows Die Twice", genre: "Action", rating: "4.7", image: "https://i.pinimg.com/736x/e1/52/cb/e152cbff0556bc2382ab0ae001d0a342.jpg" },
    { id: 5, name: "Elden Ring", genre: "RPG", rating: "4.9", image: "https://preview.redd.it/ow18c13yni571.jpg?width=1225&format=pjpg&auto=webp&s=891fa0ac95a4581317c9f981361de5b56d40be58" },
    { id: 6, name: "Apex Legends", genre: "Shooter", rating: "4.6", image: "https://m.media-amazon.com/images/M/MV5BM2Q5YmMzM2ItNzY2OS00OWQ3LTkzMzMtYzJiYTE4NDVjODgzXkEyXkFqcGc@._V1_.jpg" },
    { id: 7, name: "Cyberpunk 2077", genre: "RPG", rating: "4.5", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ebdqj4jGjlsm3fLOo9gq79AmIKj6SqoFXA&s" },
    { id: 8, name: "League of Legends", genre: "MOBA", rating: "4.4", image: "https://cdn-images.dzcdn.net/images/artist/21e53b8e8285f84f60601d895c39c900/1900x1900-000000-80-0-0.jpg" }
  ];

  const filters = ['All', 'Shooter', 'RPG', 'Action', 'MOBA'];
  const filteredGames = activeFilter === 'All' ? allGames : allGames.filter(g => g.genre === activeFilter);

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
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { scale: 0.9, opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <div className="container-fluid px-0 bg-black text-white min-vh-100">
      
      {/* 1. PAGE HEADER */}
      <section className="py-5 mt-5">
        <div className="row w-100 mx-0 align-items-center justify-content-center" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="col-lg-5 ps-lg-5">
            <motion.h1 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="display-3 fw-black mb-3 text-uppercase" 
              style={{ letterSpacing: '-3px' }}
            >
              THE <span className="text-primary">LIBRARY.</span>
            </motion.h1>
            <motion.p 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="fs-5 text-secondary opacity-75 mb-0" 
              style={{ maxWidth: '400px' }}
            >
              Browse our curated collection of competitive titles and find your next challenge.
            </motion.p>
          </div>
          <div className="col-lg-6 d-none d-lg-block">
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ duration: 1 }}
              style={{ 
                height: '150px', 
                clipPath: 'polygon(10% 0%, 100% 0%, 100% 100%, 0% 100%)',
                backgroundImage: `url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></motion.div>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR */}
      <div className="container-fluid px-md-5 mb-5">
        <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start ps-lg-5">
          {filters.map((filter, index) => (
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`btn rounded-0 fw-bold text-uppercase px-4 py-2 transition-all ${activeFilter === filter ? 'btn-primary' : 'btn-outline-secondary text-white'}`}
              style={{ fontSize: '0.8rem', letterSpacing: '1px' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter}
            </motion.button>
          ))}
        </div>
      </div>

      {/* 3. GAMES GRID */}
      <section className="pb-5 px-md-5">
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="row g-0 px-lg-5"
        >
          <AnimatePresence mode='popLayout'>
            {filteredGames.map((game) => (
              <motion.div 
                layout
                key={game.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="col-sm-6 col-md-4 col-xl-3"
              >
                <div className="d-flex flex-column h-100 bg-black overflow-hidden border border-dark" style={{ minHeight: '480px' }}>
                  
                  {/* Image Area with Zoom/Color Hover */}
                  <div className="flex-grow-1 overflow-hidden position-relative" style={{ backgroundColor: '#000' }}>
                    <img 
                      src={game.image} 
                      className="w-100 h-100 object-fit-cover d-block" 
                      alt={game.name}
                      style={{ 
                        filter: 'grayscale(100%) brightness(0.6)', 
                        transition: 'transform 0.6s cubic-bezier(0.33, 1, 0.68, 1), filter 0.6s ease' 
                      }}
                      onMouseOver={e => {
                        e.currentTarget.style.filter = 'grayscale(0%) brightness(1)';
                        e.currentTarget.style.transform = 'scale(1.1)';
                      }}
                      onMouseOut={e => {
                        e.currentTarget.style.filter = 'grayscale(100%) brightness(0.6)';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 h-25" style={{ background: 'linear-gradient(to top, #000, transparent)', marginBottom: '-1px' }}></div>
                  </div>

                  {/* Text Area */}
                  <div className="p-4 bg-black">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="fw-black text-uppercase mb-0 text-white" 
                          style={{ letterSpacing: '-0.5px', height: '2.5rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', fontSize: '1.1rem' }}>
                        {game.name}
                      </h5>
                      <span className="text-primary fw-bold ms-2 small">★ {game.rating}</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <span className="small text-secondary fw-bold text-uppercase tracking-widest" style={{ fontSize: '0.6rem' }}>
                        {game.genre}
                      </span>
                      <button className="btn btn-link text-white p-0 fw-bold text-decoration-none small border-bottom border-primary pb-1 rounded-0" style={{ fontSize: '0.75rem' }}>
                        VIEW SPECS →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

    </div>
  );
}

export default Games;