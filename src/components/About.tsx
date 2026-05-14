import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
      style={styles.container}
    >
      {/* Top Banner Image */}
      <div style={styles.bannerContainer}>
        <img src="/assets/rider.png" alt="Rider" style={styles.bannerImage} />
        <div style={styles.bannerOverlay} />
      </div>

      {/* Content Area */}
      <div style={styles.contentArea}>
        <div style={styles.leftContent}>
          <h2 style={styles.title}>ABOUT<br/>US</h2>
          <div style={styles.textContainer}>
            <p style={styles.text}>
              Yamaha Corporation (ヤマハ株式会社 Yamaha kabushiki gaisha, /jæməhɑ:/; pengucapan bahasa Jepang: [jamaha]) adalah perusahaan multinasional dan konglomerat asal Jepang yang menawarkan berbagai produk dan jasa.
            </p>
            <p style={styles.text}>
              Perusahaan ini adalah salah satu komponen dari Nikkei 225 dan merupakan produsen piano terbesar di dunia. Divisi sepeda motornya dipisah pada tahun 1955 untuk membentuk Yamaha Motor Co., Ltd, dan awalnya merupakan afiliasi dari perusahaan ini. Namun, kemudian menjadi independen. Walaupun begitu, Yamaha Corporation tetap menjadi pemegang saham besar di Yamaha Motor.
            </p>
          </div>
        </div>

        <div style={styles.rightContent}>
          <div style={styles.buildingImageContainer}>
            {/* We didn't generate the building image successfully, we will use a fallback or CSS shape */}
            <div style={styles.buildingPlaceholder}>
               <span style={styles.buildingText}>YAMAHA</span>
            </div>
          </div>
          <div style={styles.addressBox}>
            <p style={styles.addressTitle}>MANUFAKTUR MOTOR YAMAHA INDONESIA</p>
            <p style={styles.addressText}>021 2457 5555</p>
            <p style={styles.addressText}>JL. DR. KRT. RADJIMAN WIDYODININGRAT</p>
            <p style={styles.addressText}>RT/RW 009-06 RAWA TERATE,</p>
            <p style={styles.addressText}>CAKUNG JAKARTA TIMUR 13920 INDONESIA</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'absolute',
    top: '80px', // Below navbar
    left: '100px', // Next to sidebar
    right: '40px',
    bottom: '80px', // Above bottom nav
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  bannerContainer: {
    width: '100%',
    height: '40%',
    position: 'relative',
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 20%',
  },
  bannerOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, var(--bg-dark), transparent)',
  },
  contentArea: {
    display: 'flex',
    padding: '40px 0',
    height: '60%',
    gap: '60px',
  },
  leftContent: {
    flex: 1.5,
    display: 'flex',
    gap: '40px',
  },
  title: {
    fontSize: '36px',
    fontWeight: 300,
    lineHeight: 1.1,
    color: 'white',
    margin: 0,
    minWidth: '120px',
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  text: {
    fontSize: '12px',
    lineHeight: 1.6,
    color: 'var(--text-secondary)',
    margin: 0,
    maxWidth: '500px',
    textAlign: 'justify',
  },
  rightContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  buildingImageContainer: {
    width: '100%',
    height: '180px',
    backgroundColor: '#0a1f1a',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  buildingPlaceholder: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,0,0,0.5))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buildingText: {
    color: 'rgba(255,255,255,0.2)',
    fontWeight: 700,
    fontSize: '16px',
    letterSpacing: '2px',
  },
  addressBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  addressTitle: {
    fontSize: '11px',
    fontWeight: 700,
    color: 'white',
    margin: '0 0 10px 0',
  },
  addressText: {
    fontSize: '10px',
    color: 'var(--text-secondary)',
    margin: 0,
  }
};

export default About;
