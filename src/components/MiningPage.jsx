// src/components/MiningPage.jsx
// (已恢复为“纯中文”版)

import { useWeb3 } from '../contexts/Web3Context';
import ActivatePage from './ActivatePage';
import DashboardPage from './DashboardPage';

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10";

// 加载中的 UI
const LoadingSpinner = () => (
  <div className={`flex justify-center items-center p-16 ${glassCardStyle}`}>
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
    <span className="ml-4 text-gray-300">正在连接钱包并检查状态...</span>
  </div>
);

// 未连接时的 UI
const ConnectPrompt = () => (
  <div className={`text-center p-12 max-w-lg mx-auto ${glassCardStyle}`}>
    <h2 className="text-3xl font-bold mb-4 text-cyan-400">欢迎来到 MMT 挖矿</h2>
    <p className="text-gray-300 mb-6">请点击右上角按钮，连接你的钱包以开始。</p>
  </div>
);

// (已移除) "WrongNetworkPrompt"


export default function MiningPage() {
  // 1. (已恢复) 移除了 "isCorrectNetwork"
  const { userAddress, isActivated, isLoadingStatus } = useWeb3();

  // 2. (已恢复) 恢复为 4 步渲染逻辑
  if (!userAddress) {
    return <ConnectPrompt />; // 状态1: 未连接
  }
  
  // (已移除) "isCorrectNetwork" 检查

  if (isLoadingStatus) {
    return <LoadingSpinner />; // 状态2: 正在检查...
  }
  
  if (isActivated) {
    return <DashboardPage />; // 状态3: 已激活
  }
  
  return <ActivatePage />; // 状态4: 未激活
}