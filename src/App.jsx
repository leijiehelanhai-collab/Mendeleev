// src/App.jsx

import { Routes, Route } from 'react-router-dom';

// 1. 导入所有组件和页面
import Header from './components/Header'; 
import DesktopNav from './components/DesktopNav'; 
import MobileBottomNav from './components/MobileBottomNav'; 
import ParticlesBackground from './components/ParticlesBackground';
import MiningPage from './components/MiningPage'; 
import SwapPage from './components/SwapPage';     
import WhitepaperPage from './components/WhitepaperPage'; 
import NodesPage from './components/NodesPage'; // 2. (新) 导入节点页面

function App() {
  
  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8 relative pb-24 md:pb-8"> 
      
      <ParticlesBackground /> 
      <Header /> 
      <DesktopNav /> 
      
      <main className="max-w-7xl mx-auto mt-8 md:mt-0 relative z-10">
        <Routes>
          {/* --- (这是修复) --- */}
          <Route path="/" element={<MiningPage />} />
          <Route path="/swap" element={<SwapPage />} />
          <Route path="/whitepaper" element={<WhitepaperPage />} />
          <Route path="/nodes" element={<NodesPage />} />
        </Routes>
      </main>
      
      <MobileBottomNav /> 
      
    </div>
  );
}

export default App;