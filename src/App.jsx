// src/App.jsx

import { Routes, Route } from 'react-router-dom';

// 1. 确保所有组件都被正确导入
import Header from './components/Header'; // (新) 顶部 Logo + 钱包
import DesktopNav from './components/DesktopNav'; // (新) 桌面链接
import MobileBottomNav from './components/MobileBottomNav'; // 底部导航 (手机)
import ParticlesBackground from './components/ParticlesBackground';

// 导入页面 (保持不变)
import MiningPage from './components/MiningPage'; 
import SwapPage from './components/SwapPage';     
import WhitepaperPage from './components/WhitepaperPage'; 

function App() {
  
  return (
    // (布局) pb-24 md:pb-8 (为手机底部导航留出空间)
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8 relative pb-24 md:pb-8"> 
      
      <ParticlesBackground /> 
      
      <Header /> {/* 1. 始终显示的页眉 (Logo + 钱包) */}
      
      {/* 2. (这是修复) 确保 <DesktopNav /> 这一行存在 */}
      <DesktopNav /> {/* 2. 只在桌面上显示的“居中”导航链接 */}
      
      {/* 3. 主内容区域 (mt-8 在手机上, mt-0 在桌面上) */}
      <main className="max-w-7xl mx-auto mt-8 md:mt-0 relative z-10">
        <Routes>
          <Route path="/" element={<MiningPage />} />
          <Route path="/swap" element={<SwapPage />} />
          <Route path="/whitepaper" element={<WhitepaperPage />} />
        </Routes>
      </main>
      
      <MobileBottomNav /> {/* 4. 只在手机上显示的底部导航 */}
      
    </div>
  );
}

export default App;