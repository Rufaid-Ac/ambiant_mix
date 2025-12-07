import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AudioProvider } from './contexts/AudioContext';
import { StorageProvider } from './contexts/StorageContext';
import Navbar from './components/layout/Navbar';
import ChatCompanion from './components/chat/ChatCompanion';

import Welcome from './pages/Welcome';
import Mixer from './pages/Mixer';
import Presets from './pages/Presets';
import History from './pages/History';
import Stats from './pages/Stats';

// Layout wrapper to conditionally show things if needed (e.g. specialized Welcome page)
const AppLayout = ({ children }) => {
  const location = useLocation();
  const isWelcome = location.pathname === '/';

  return (
    <div className="app-container">
      {!isWelcome && <Navbar />}
      <main className="main-content">
        {children}
      </main>
      <ChatCompanion />
    </div>
  );
};

function App() {
  return (
    <StorageProvider>
      <AudioProvider>
        <Router>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Welcome />} />
              <Route path="/mixer" element={<Mixer />} />
              <Route path="/presets" element={<Presets />} />
              <Route path="/stats" element={<Stats />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </AppLayout>
        </Router>
      </AudioProvider>
    </StorageProvider>
  );
}

export default App;
