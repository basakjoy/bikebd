import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, setCurrentSection }) => {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <button style={styles.menuButton}>
          <Menu size={24} />
        </button>
        <h1 style={styles.logo}>YAMAHA</h1>
      </div>

      <div style={styles.right}>
        <ul style={styles.navLinks}>
          {['DEALER', 'PRODUCT', 'PARTS & WEAR', 'ABOUT US'].map((link) => {
            const isActive = currentSection === link.toLowerCase();
            return (
              <li key={link}>
                <button 
                  style={{
                    ...styles.link,
                    fontWeight: isActive ? 700 : 400,
                    opacity: isActive ? 1 : 0.7,
                  }}
                  onClick={() => setCurrentSection(link.toLowerCase())}
                >
                  {link}
                  {isActive && (
                     <motion.div layoutId="underline" style={styles.activeLine} />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div style={styles.langSelector}>
          <span>ENG</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </nav>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '30px 40px',
    position: 'relative',
    zIndex: 10,
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
  },
  menuButton: {
    background: 'none',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: '28px',
    fontWeight: 900,
    letterSpacing: '1px',
    margin: 0,
    lineHeight: 1,
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '40px',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '30px',
    margin: 0,
    padding: 0,
  },
  link: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '12px',
    letterSpacing: '1px',
    cursor: 'pointer',
    position: 'relative',
    padding: '5px 0',
  },
  activeLine: {
    position: 'absolute',
    bottom: -5,
    left: 0,
    width: '100%',
    height: '2px',
    backgroundColor: 'white',
  },
  langSelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '12px',
    fontWeight: 500,
    cursor: 'pointer',
  }
};

export default Navbar;
