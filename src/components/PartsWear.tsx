import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const PartsWear = () => {
  const items = [
    { id: 1, name: 'Aerox Carbon Exhaust', price: 'Rp 1,5 Juta', type: 'Part' },
    { id: 2, name: 'Yamaha Racing Jacket', price: 'Rp 850 Ribu', type: 'Wear' },
    { id: 3, name: 'Sport Visor Black', price: 'Rp 350 Ribu', type: 'Part' },
    { id: 4, name: 'Premium Leather Gloves', price: 'Rp 450 Ribu', type: 'Wear' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      style={styles.container}
    >
      <div style={styles.header}>
        <h2 style={styles.title}>PARTS & <span style={styles.goldText}>WEAR</span></h2>
        <div style={styles.filters}>
          <button style={styles.activeFilter}>ALL</button>
          <button style={styles.filter}>PARTS</button>
          <button style={styles.filter}>WEAR</button>
        </div>
      </div>

      <div style={styles.grid}>
        {items.map((item) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={item.id} 
            style={styles.card}
          >
            <div style={styles.imagePlaceholder}>
               <ShoppingBag size={40} style={{ color: 'rgba(255,255,255,0.1)' }} />
            </div>
            <div style={styles.cardInfo}>
              <span style={styles.tag}>{item.type}</span>
              <h3 style={styles.itemName}>{item.name}</h3>
              <p style={styles.itemPrice}>{item.price}</p>
              <button className="hero-button" style={styles.buyBtn}>ADD TO CART</button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'absolute',
    top: '110px',
    left: '100px',
    right: '60px',
    bottom: '80px',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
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
  filters: {
    display: 'flex',
    gap: '15px',
  },
  activeFilter: {
    background: 'white',
    color: 'var(--bg-dark)',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  filter: {
    background: 'transparent',
    color: 'rgba(255,255,255,0.6)',
    border: '1px solid rgba(255,255,255,0.2)',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px',
    overflowY: 'auto',
    paddingBottom: '20px',
  },
  card: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '16px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  imagePlaceholder: {
    height: '180px',
    background: 'linear-gradient(to bottom, rgba(255,255,255,0.05), transparent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  tag: {
    fontSize: '10px',
    color: 'var(--accent-green)',
    fontWeight: 700,
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  itemName: {
    fontSize: '16px',
    fontWeight: 600,
    margin: 0,
    lineHeight: 1.3,
  },
  itemPrice: {
    fontSize: '18px',
    fontWeight: 800,
    margin: '5px 0 15px 0',
    color: '#d4bc8f',
  },
  buyBtn: {
    background: 'transparent',
    border: '1px solid white',
    color: 'white',
    padding: '10px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: 'bold',
    transition: 'all 0.3s',
    textAlign: 'center',
  }
};

export default PartsWear;
