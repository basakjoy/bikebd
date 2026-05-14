import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search } from 'lucide-react';

const Dealer = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
      style={styles.container}
    >
      <div style={styles.header}>
        <h2 style={styles.title}>FIND A <span style={styles.goldText}>DEALER</span></h2>
        <div style={styles.searchBar}>
          <Search size={20} style={{ color: 'rgba(255,255,255,0.5)' }} />
          <input type="text" placeholder="Enter Zip Code or City" style={styles.input} />
          <button className="hero-button" style={styles.searchButton}>SEARCH</button>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.mapContainer}>
          <div style={styles.mapPlaceholder}>
             <MapPin size={48} style={{ color: 'var(--accent-green)', opacity: 0.5 }} />
             <p style={styles.mapText}>Interactive Map Explorer</p>
          </div>
        </div>
        
        <div style={styles.dealerList}>
          {[1, 2, 3].map((item) => (
            <div key={item} style={styles.dealerCard}>
              <h3 style={styles.dealerName}>Yamaha Flagship Center {item}</h3>
              <p style={styles.dealerAddress}>123 Moto Street, Jakarta</p>
              <div style={styles.dealerActions}>
                <button style={styles.actionBtn}>Get Directions</button>
                <button style={{ ...styles.actionBtn, borderColor: 'var(--accent-green)', color: 'var(--accent-green)' }}>Contact</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'absolute',
    top: '100px',
    left: '100px',
    right: '60px',
    bottom: '80px',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    zIndex: 2,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '42px',
    fontWeight: 900,
    margin: 0,
    letterSpacing: '2px',
  },
  goldText: {
    color: '#d4bc8f',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '30px',
    padding: '5px 5px 5px 20px',
    gap: '15px',
    width: '400px',
  },
  input: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    color: 'white',
    outline: 'none',
    fontSize: '14px',
  },
  searchButton: {
    background: 'transparent',
    border: '1px solid white',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  content: {
    display: 'flex',
    flex: 1,
    gap: '30px',
    overflow: 'hidden',
  },
  mapContainer: {
    flex: 2,
    borderRadius: '15px',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  mapPlaceholder: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #0a1f1a, #112520)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
  },
  mapText: {
    color: 'rgba(255,255,255,0.3)',
    fontWeight: 600,
  },
  dealerList: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    overflowY: 'auto',
    paddingRight: '10px',
  },
  dealerCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    transition: 'transform 0.2s',
  },
  dealerName: {
    fontSize: '16px',
    margin: 0,
    fontWeight: 700,
  },
  dealerAddress: {
    fontSize: '12px',
    color: 'rgba(255,255,255,0.5)',
    margin: 0,
  },
  dealerActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
  },
  actionBtn: {
    flex: 1,
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.2)',
    color: 'white',
    padding: '8px',
    borderRadius: '8px',
    fontSize: '11px',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.2s',
  }
};

export default Dealer;
