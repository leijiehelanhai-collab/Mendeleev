// src/components/SwapPage.jsx
import { FaExchangeAlt, FaRocket, FaStopwatch } from 'react-icons/fa'; 
import { IoNotifications } from 'react-icons/io5';
// 1. 移除了 useTranslation

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10";

export default function SwapPage() {
  // 2. 移除了 const { t }

  return (
    // 3. 恢复硬编码的中文
    <div className={`max-w-lg mx-auto p-8 text-center ${glassCardStyle}`}>
      
      <div className="mx-auto w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500">
        <FaExchangeAlt className="text-cyan-400 text-4xl" />
      </div>

      <h2 className="text-3xl font-bold mt-6 mb-2">代币兑换</h2>
      <div className="w-full h-px bg-cyan-500/30 mb-4"></div>
      
      <p className="text-2xl font-bold text-gray-400 mb-4">暂未开放</p>
      <p className="text-gray-300 mb-8">
        我们正在开发强大的代币兑换功能，将为您提供安全、快速、低成本的交易体验。敬请期待！
      </p>

      <div className="space-y-4 text-left">
        <div className="bg-slate-900/70 p-4 rounded-lg flex items-center gap-4">
          <FaExchangeAlt className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-bold">代币兑换</h4>
            <p className="text-sm text-gray-400">支持多种代币之间的快速兑换</p>
          </div>
        </div>
        <div className="bg-slate-900/70 p-4 rounded-lg flex items-center gap-4">
          <FaRocket className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-bold">低滑点交易</h4>
            <p className="text-sm text-gray-400">智能路由确保最佳兑换价格</p>
          </div>
        </div>
        <div className="bg-slate-900/70 p-4 rounded-lg flex items-center gap-4">
          <FaStopwatch className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-bold">限价订单</h4>
            <p className="text-sm text-gray-400">设置目标价格，自动执行交易</p>
          </div>
        </div>
      </div>

      <button className="mt-8 w-full bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2">
        <IoNotifications />
        开放时通知我
      </button>
    </div>
  );
}