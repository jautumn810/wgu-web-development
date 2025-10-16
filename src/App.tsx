import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './components/Home';
import Sacramento from './components/Sacramento';
import LosAngeles from './components/LosAngeles';
import SanDiego from './components/SanDiego';
import Contact from './components/Contact';
import './styles/styles.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Header />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sacramento" element={<Sacramento />} />
          <Route path="/losangeles" element={<LosAngeles />} />
          <Route path="/sandiego" element={<SanDiego />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
