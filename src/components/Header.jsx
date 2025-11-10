// src/components/Header.jsx
import { useWeb3 } from '../contexts/Web3Context';
import { FaWallet } from 'react-icons/fa'; 
import { IoLanguage } from 'react-icons/io5'; 

export default function Header() {
  const { userAddress, connectWallet, disconnectWallet } = useWeb3();

  return (
    <header className="flex justify-between items-center bg-black/30 backdrop-blur-sm p-4 rounded-lg shadow-lg border-b border-cyan-500/30">
      
      <h1 className="text-xl font-bold text-cyan-400">MiningDApp</h1>

      <div className="flex items-center gap-3">
        {userAddress ? (
          <>
            {/* (已修复) 硬编码为 BNB Testnet */}
            <button className="hidden md:flex items-center gap-2 border border-green-500 text-green-400 py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-500/10 transition-colors">
              BNB Testnet
            </button>

            <button 
              className="bg-slate-700/50 border border-slate-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-slate-600/50 transition-colors flex items-center gap-1"
            >
              <IoLanguage /> EN
            </button>

            <button 
              onClick={disconnectWallet}
              className="bg-cyan-500 text-black py-2 px-4 rounded-lg text-sm font-mono font-bold hover:bg-cyan-400 transition-colors flex items-center gap-2"
              title="点击以断开连接"
            >
              <FaWallet />
              {`${userAddress.substring(0, 6)}...${userAddress.substring(userAddress.length - 4)}`}
            </button>
          </>
        ) : (
          <button
            onClick={connectWallet}
            className="bg-cyan-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-cyan-600 transition-colors shadow-md shadow-cyan-500/20"
          >
            连接钱包
          </button>
        )}
      </div>
    </header>
  );
}