import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BottomNavProps {
  currentSection: string;
  activeFeature: string;
  setActiveFeature: (feature: string) => void;
  prevBikeName?: string;
  nextBikeName?: string;
  onNextBike?: () => void;
  onPrevBike?: () => void;
  totalBikes?: number;
  activeBikeIndex?: number;
}

const BottomNav: React.FC<BottomNavProps> = ({ 
  currentSection, 
  activeFeature, 
  setActiveFeature,
  prevBikeName = 'Aerox 155 VVA',
  nextBikeName = 'NMax Connected',
  onNextBike,
  onPrevBike,
  totalBikes = 9,
  activeBikeIndex = 6
}) => {
  return (
    <div style={styles.container}>
      {/* Upper Links */}
      {currentSection === 'product' && (
        <div style={styles.linksContainer}>
          {['TOP FEATURES', 'GALLERY', 'SPECS', 'ACCESSORIES'].map(link => (
            <button 
              key={link} 
              style={{
                ...styles.link,
                opacity: activeFeature === link ? 1 : 0.6,
                fontWeight: activeFeature === link ? 700 : 400,
                color: activeFeature === link ? 'var(--accent-green)' : 'white'
              }}
              onClick={() => setActiveFeature(link)}
            >
              <span style={styles.plus}>+</span> {link}
            </button>
          ))}
        </div>
      )}

      {/* Navigation Footer */}
      <div style={styles.footer}>
        <div style={styles.sideNav} onClick={onPrevBike}>
          <ChevronLeft size={16} style={{ color: 'var(--accent-green)' }} />
          <span>{prevBikeName}</span>
        </div>
        
        <div style={styles.dots}>
          {[...Array(totalBikes)].map((_, i) => (
            <div 
              key={i} 
              style={{
                ...styles.dot,
                background: i === activeBikeIndex ? 'white' : 'rgba(255,255,255,0.2)',
                transform: i === activeBikeIndex ? 'scale(1.5)' : 'scale(1)',
              }} 
            />
          ))}
        </div>

        <div style={styles.sideNav} onClick={onNextBike}>
          <span>{nextBikeName}</span>
          <ChevronRight size={16} style={{ color: 'var(--accent-green)' }} />
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'absolute',
    bottom: 0,
    left: '80px', // Right of sidebar
    right: 0,
    padding: '0 40px 30px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    zIndex: 10,
  },
  linksContainer: {
    display: 'flex',
    gap: '40px',
  },
  link: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '11px',
    letterSpacing: '1px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    opacity: 0.8,
    transition: 'opacity 0.3s ease',
  },
  plus: {
    color: 'var(--text-secondary)',
    fontSize: '14px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sideNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: 'var(--accent-green)',
    fontSize: '14px',
    cursor: 'pointer',
  },
  dots: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  dot: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
  }
};

export default BottomNav;
