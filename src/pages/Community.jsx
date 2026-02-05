import React from 'react';
import { motion } from 'framer-motion';

function Community() {
  const squads = [
    { id: 1, name: "Neon Vipers", members: "1.2k", rank: "Diamond", activity: "High", color: "#0d6efd" },
    { id: 2, name: "Shadow Protocol", members: "850", rank: "Platinum", activity: "Medium", color: "#6610f2" },
    { id: 3, name: "Apex Predators", members: "2.5k", rank: "Master", activity: "Viral", color: "#fd7e14" },
  ];

  const threads = [
    { id: 1, title: "Best mouse settings for Wuthering Waves?", author: "Zenith01", replies: 42 },
    { id: 2, title: "Squad recruitment for Valorant Masters", author: "ViperKing", replies: 128 },
    { id: 3, title: "Upcoming Patch 2.0 Discussion", author: "GameAdmin", replies: 310 },
  ];

  return (
    <div className="container-fluid px-0 bg-black text-white min-vh-100" style={{ paddingTop: '100px' }}>
      
      {/* 1. HERO SECTION - Matches Home UI */}
      <section className="py-5">
        <div className="row w-100 mx-0 align-items-center" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="col-lg-6 ps-lg-5">
            <motion.h1 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="display-2 fw-black text-uppercase" 
              style={{ letterSpacing: '-4px' }}
            >
              UNITED BY <span className="text-primary">CODE.</span>
            </motion.h1>
            <p className="fs-5 text-secondary opacity-75 mb-4" style={{ maxWidth: '500px' }}>
              Join the elite. Form squads, climb the global leaderboards, and dominate the conversation.
            </p>
            <button className="btn btn-primary rounded-0 px-5 py-3 fw-bold text-uppercase">Create a Squad</button>
          </div>
          <div className="col-lg-6 d-none d-lg-block position-relative">
             <div style={{ 
                height: '300px', 
                clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)',
                backgroundImage: `url('https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1000&auto=format&fit=crop')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: '0.6',
                borderLeft: '4px solid #0d6efd'
             }}></div>
          </div>
        </div>
      </section>

      {/* 2. SQUAD CARDS - Matches Games Card Interaction */}
      <section className="container-fluid px-md-5 py-5">
        <h3 className="fw-black text-uppercase mb-4 ps-lg-4" style={{ letterSpacing: '2px' }}>Trending Squads</h3>
        <div className="row g-4 px-lg-4">
          {squads.map(squad => (
            <div className="col-md-4" key={squad.id}>
              <div className="p-4 border border-dark bg-black transition-all position-relative overflow-hidden group"
                   style={{ cursor: 'pointer', transition: '0.3s' }}
                   onMouseOver={e => e.currentTarget.style.borderColor = '#0d6efd'}
                   onMouseOut={e => e.currentTarget.style.borderColor = '#212529'}>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h4 className="fw-bold mb-0">{squad.name}</h4>
                    <span className="small text-secondary fw-bold text-uppercase">{squad.rank} Division</span>
                  </div>
                  <div className="px-2 py-1 bg-primary text-white small fw-bold">{squad.activity}</div>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-4">
                   <span className="text-secondary small">{squad.members} Members</span>
                   <button className="btn btn-link text-primary p-0 text-decoration-none fw-bold small">JOIN →</button>
                </div>
                {/* Background Glow Detail */}
                <div className="position-absolute" style={{ 
                    width: '100px', height: '100px', background: squad.color, 
                    filter: 'blur(80px)', top: '-50px', right: '-50px', opacity: '0.3' 
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FORUM LIST & LEADERBOARD SECTION */}
      <section className="container-fluid px-md-5 py-5 border-top border-dark">
        <div className="row px-lg-4">
          
          {/* Forum Threads */}
          <div className="col-lg-8 pe-lg-5">
            <h3 className="fw-black text-uppercase mb-4" style={{ letterSpacing: '2px' }}>Live Discussions</h3>
            <div className="list-group list-group-flush">
              {threads.map(thread => (
                <div key={thread.id} className="list-group-item bg-transparent border-dark text-white px-0 py-4 d-flex justify-content-between align-items-center transition-all hover-opacity" style={{ cursor: 'pointer' }}>
                  <div>
                    <h5 className="mb-1 fw-bold">{thread.title}</h5>
                    <span className="small text-secondary">Started by <span className="text-primary">{thread.author}</span></span>
                  </div>
                  <div className="text-end text-secondary">
                    <div className="fw-bold">{thread.replies}</div>
                    <div className="small text-uppercase" style={{ fontSize: '0.6rem' }}>Replies</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Leaderboard Side-Widget */}
          <div className="col-lg-4 mt-5 mt-lg-0">
            <div className="p-4 bg-dark bg-opacity-25 border border-dark border-top-0">
              <h5 className="fw-black text-uppercase mb-4 text-primary">Top Contributors</h5>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="d-flex align-items-center mb-3">
                  <span className="fw-black me-3 text-secondary">0{i}</span>
                  <div className="rounded-circle bg-primary me-2" style={{ width: '30px', height: '30px' }}></div>
                  <span className="fw-bold flex-grow-1 small">Gamer_Pro_{i}</span>
                  <span className="text-primary fw-bold small">+{1000 - (i * 100)}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Community;