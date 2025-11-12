// src/App.jsx
// (已升级：添加了全局 Toast 渲染器)
import { useEffect } from 'react';

import { Routes, Route, useNavigate } from 'react-router-dom';
import { useWeb3 } from './contexts/Web3Context'; // 1. (新) 导入 useWeb3
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'; // 2. (新) 导入图标

// ... (导入所有组件和页面)
import Header from './components/Header'; 
import DesktopNav from './components/DesktopNav'; 
import MobileBottomNav from './components/MobileBottomNav'; 
import ParticlesBackground from './components/ParticlesBackground';
import MiningPage from './components/MiningPage'; 
import SwapPage from './components/SwapPage'; 
import WhitepaperPage from './components/WhitepaperPage'; 
import NodesPage from './components/NodesPage';

// 3. (新) 创建 Toast 弹窗组件
const GlobalToast = () => {
  const { toast } = useWeb3();
  
  if (!toast.show) {
    return null;
  }

  const isError = toast.type === 'error';

  return (
    <div 
      className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] 
                 bg-slate-800/80 backdrop-blur-md rounded-lg shadow-xl 
                 max-w-sm w-11/12 p-6
                 ${isError 
                   ? 'border border-red-500/50 shadow-red-500/10' 
                   : 'border border-cyan-500/50 shadow-cyan-500/10'
                 }`}
    >
      <div className="flex flex-col items-center justify-center gap-4">
        {isError ? (
          <FaExclamationCircle className="text-red-400 text-5xl" />
        ) : (
          <FaCheckCircle className="text-cyan-400 text-5xl" />
        )}
        <p className="text-white text-lg text-center">{toast.message}</p>
      </div>
    </div>
  );
};


function App() {
  const { isSupportedNetwork, switchToRequiredNetwork, network } = useWeb3();
  const navigate = useNavigate();
  
  // 当网络不受支持时，强制回到首页（激活入口）
  useEffect(() => {
    if (!isSupportedNetwork) {
      navigate('/');
    }
  }, [isSupportedNetwork, navigate]);

  return (
    <div className="min-h-screen text-white p-4 md:p-8 relative pb-24 md:pb-8"> 
      
      <ParticlesBackground /> 
      <Header /> 
      <DesktopNav /> 
      
      {/* 网络不匹配时的覆盖层提示 */}
      {!isSupportedNetwork && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative z-[95] bg-slate-900/95 border border-yellow-500/40 rounded-xl p-6 w-[480px] max-w-[90vw] shadow-xl shadow-yellow-500/10 text-center">
            <h4 className="text-xl font-bold mb-3 text-yellow-300">Wrong Network</h4>
            <p className="text-gray-300 mb-5">This DApp currently supports BNB Testnet only. You are on: <span className="text-yellow-300">{network?.name || 'Unknown'}</span></p>
            <button onClick={switchToRequiredNetwork} className="w-full py-3 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition-colors">Switch to BNB Testnet</button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto mt-8 md:mt-0 relative z-10">
        <Routes>
          <Route path="/" element={<MiningPage />} />
          <Route path="/swap" element={<SwapPage />} />
          <Route path="/whitepaper" element={<WhitepaperPage />} />
          <Route path="/nodes" element={<NodesPage />} />
        </Routes>
      </main>
      
      <MobileBottomNav /> 
      
      <GlobalToast /> {/* 4. (新) 在这里渲染全局弹窗 */}
      
    </div>
  );
}

export default App;