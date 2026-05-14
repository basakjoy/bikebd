import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Bike {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  price: string;
  image: string;
  year: string;
  color: string;
}

const Hero = ({ 
  activeFeature, 
  bike,
  onNext,
  onPrev
}: { 
  activeFeature?: string,
  bike: Bike,
  onNext: () => void,
  onPrev: () => void
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
      style={styles.container}
    >
      {/* Huge Background Text */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={bike.year}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.1, opacity: 0 }}
          transition={{ duration: 1 }}
          className="big-text-bg"
        >
          {bike.year}
        </motion.div>
      </AnimatePresence>

      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        style={styles.mainNavLeft}
        onClick={onPrev}
      >
        <ChevronLeft size={48} strokeWidth={1} style={{ color: 'rgba(255,255,255,0.3)' }} />
      </motion.button>

      {/* Main Scooter Image */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={bike.id}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          style={styles.imageContainer}
        >
          <img src={bike.image} alt={bike.name} style={{...styles.image, filter: `${styles.image.filter} ${bike.color}`}} />
        </motion.div>
      </AnimatePresence>

      <motion.button 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        style={styles.mainNavRight}
        onClick={onNext}
      >
        <ChevronRight size={48} strokeWidth={1} style={{ color: 'rgba(255,255,255,0.3)' }} />
      </motion.button>

      {/* Info Box */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={styles.infoBox}
        key={`info-${activeFeature}-${bike.id}`}
      >
        <h2 style={styles.title}>{bike.name}<br/>{bike.subtitle}<br/><span style={styles.goldText}>{bike.tag}</span></h2>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {(!activeFeature || activeFeature === 'TOP FEATURES') && (
              <div style={styles.priceContainer}>
                <p style={styles.priceLabel}>BASE PRICE</p>
                <p style={styles.price}>{bike.price}</p>
              </div>
            )}
            {activeFeature === 'SPECS' && (
              <div style={styles.priceContainer}>
                <p style={styles.priceLabel}>ENGINE</p>
                <p style={styles.price}>155cc LC4V VVA</p>
              </div>
            )}
            {activeFeature === 'GALLERY' && (
              <div style={styles.priceContainer}>
                <p style={styles.priceLabel}>VIEW GALLERY</p>
                <p style={styles.price}>12 Images</p>
              </div>
            )}
            {activeFeature === 'ACCESSORIES' && (
              <div style={styles.priceContainer}>
                <p style={styles.priceLabel}>GENUINE ACCESSORIES</p>
                <p style={styles.price}>Available Now</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <button className="hero-button" style={styles.button}>
          {activeFeature === 'GALLERY' ? 'VIEW NOW' : 'FIND A DEALER'}
        </button>
      </motion.div>
    </motion.div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    position: 'relative',
    zIndex: 2,
    width: '60%',
    maxWidth: '900px',
    marginRight: '20%',
    marginTop: '-5%',
  },
  image: {
    width: '100%',
    height: 'auto',
    objectFit: 'contain',
    filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.5))',
  },
  infoBox: {
    position: 'absolute',
    right: '15%',
    top: '25%',
    zIndex: 3,
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  title: {
    fontSize: '64px',
    lineHeight: 1.1,
    fontWeight: 900,
    margin: 0,
    letterSpacing: '3px',
  },
  goldText: {
    color: '#d4bc8f',
  },
  priceContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    marginTop: '10px',
  },
  priceLabel: {
    fontSize: '12px',
    color: 'rgba(255,255,255,0.6)',
    margin: 0,
    letterSpacing: '1px',
    fontWeight: 500,
  },
  price: {
    fontSize: '28px',
    fontWeight: 800,
    margin: 0,
  },
  button: {
    padding: '12px 28px',
    backgroundColor: 'transparent',
    border: '2px solid white',
    color: 'white',
    borderRadius: '30px',
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '1px',
    cursor: 'pointer',
    width: 'fit-content',
    transition: 'all 0.3s ease',
    marginTop: '15px',
  },
  mainNavLeft: {
    position: 'absolute',
    left: '80px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    zIndex: 5,
  },
  mainNavRight: {
    position: 'absolute',
    right: '40px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    zIndex: 5,
  }
};

export default Hero;
