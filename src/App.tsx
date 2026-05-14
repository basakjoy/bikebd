import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import BottomNav from './components/BottomNav';
import Dealer from './components/Dealer';
import PartsWear from './components/PartsWear';

const BIKES = [
  { id: 'aerox', name: 'AEROX', subtitle: 'CONNECTED', tag: 'ABS', price: 'Rp 30,3 Juta', image: '/assets/bike.png', year: '2022', color: 'none' },
  { id: 'nmax', name: 'NMAX', subtitle: '155 CONNECTED', tag: 'ABS', price: 'Rp 35,7 Juta', image: '/assets/bike.png', year: '2023', color: 'hue-rotate(220deg)' },
  { id: 'xmax', name: 'XMAX', subtitle: '250 CONNECTED', tag: 'MAXI', price: 'Rp 66,0 Juta', image: '/assets/bike.png', year: '2023', color: 'hue-rotate(120deg)' },
];

function App() {
  const [currentSection, setCurrentSection] = useState('product'); // 'product', 'about us', 'dealer', 'parts & wear'
  const [activeFeature, setActiveFeature] = useState('TOP FEATURES');
  const [activeBikeIndex, setActiveBikeIndex] = useState(0);

  const handleNextBike = () => {
    setActiveBikeIndex((prev) => (prev + 1) % BIKES.length);
  };

  const handlePrevBike = () => {
    setActiveBikeIndex((prev) => (prev - 1 + BIKES.length) % BIKES.length);
  };

  const currentBike = BIKES[activeBikeIndex];
  const prevBikeName = BIKES[(activeBikeIndex - 1 + BIKES.length) % BIKES.length].name;
  const nextBikeName = BIKES[(activeBikeIndex + 1) % BIKES.length].name;

  return (
    <div className="app-container">
      <Navbar currentSection={currentSection} setCurrentSection={setCurrentSection} />
      <div className="main-content">
        <Sidebar />
        
        <AnimatePresence mode="wait">
          {currentSection === 'product' && (
            <Hero 
              key="hero" 
              activeFeature={activeFeature} 
              bike={currentBike}
              onNext={handleNextBike}
              onPrev={handlePrevBike}
            />
          )}
          {currentSection === 'about us' && <About key="about" />}
          {currentSection === 'dealer' && <Dealer key="dealer" />}
          {currentSection === 'parts & wear' && <PartsWear key="parts" />}
        </AnimatePresence>
      </div>
      <BottomNav 
        currentSection={currentSection} 
        activeFeature={activeFeature}
        setActiveFeature={setActiveFeature}
        prevBikeName={prevBikeName}
        nextBikeName={nextBikeName}
        onNextBike={handleNextBike}
        onPrevBike={handlePrevBike}
        totalBikes={BIKES.length}
        activeBikeIndex={activeBikeIndex}
      />
    </div>
  );
}

export default App;
