import React from 'react';
import { FaInstagram, FaTwitter, FaFacebookF } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Sidebar = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={styles.sidebar}
    >
      <div style={styles.icons}>
        <a href="#" style={styles.iconLink}><FaInstagram size={20} /></a>
        <a href="#" style={styles.iconLink}><FaTwitter size={20} /></a>
        <a href="#" style={styles.iconLink}><FaFacebookF size={20} /></a>
      </div>
    </motion.div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
    width: '80px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  icons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  iconLink: {
    color: 'white',
    opacity: 0.7,
    transition: 'opacity 0.3s ease',
    display: 'flex',
  }
};

export default Sidebar;
