// src/components/Header.jsx
import { useState } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { FaWallet, FaGlobe, FaNetworkWired, FaEthereum, FaCoins, FaGem, FaMountain, FaRocket, FaShieldAlt, FaCube } from 'react-icons/fa';

import { getTranslations } from '../translations'; // 1. 导入“字典”

export default function Header() {
  // 2. 从“大脑”获取所有东西
  const { userAddress, connectWallet, disconnectWallet, lang, setLanguage, showToast, network, supportedNetworks, switchNetwork } = useWeb3();

  // 3. 根据当前语言，获取“翻译函数” t
  const t = getTranslations(lang);

  const [showLangModal, setShowLangModal] = useState(false);
  const [showNetModal, setShowNetModal] = useState(false);
  const chooseLang = (code) => {
    setLanguage(code);
    setShowLangModal(false);
    if (code === 'zh-CN') {
      showToast('语言已切换为中文','success');
    } else {
      showToast('Language switched','success');
    }
  };

  const getNetIcon = (n) => {
    const name = (n?.name || '').toLowerCase();
    const size = 18;
    if (name.includes('ethereum') || name.includes('sepolia')) return <FaEthereum size={size} className="text-blue-400" />;
    if (name.includes('bnb')) return <FaCoins size={size} className="text-yellow-400" />;
    if (name.includes('polygon')) return <FaGem size={size} className="text-violet-400" />;
    if (name.includes('avalanche')) return <FaMountain size={size} className="text-red-400" />;
    if (name.includes('arbitrum')) return <FaRocket size={size} className="text-cyan-300" />;
    if (name.includes('optimism')) return <FaShieldAlt size={size} className="text-red-500" />;
    if (name.includes('base')) return <FaCube size={size} className="text-sky-400" />;
    return <FaNetworkWired size={size} className="text-gray-300" />;
  };

  return (
    <>
      <header className="flex justify-between items-center bg-black/30 backdrop-blur-sm p-4 rounded-lg shadow-lg border-b border-cyan-500/30">
        <h1 className="text-xl font-bold text-cyan-400">MiningDApp</h1>
        <div className="flex items-center gap-3">
          {/* 语言按钮（右上角） */}
          <button
            onClick={() => setShowLangModal(true)}
            className="btn-shine flex items-center gap-2 h-9 md:h-10 px-3 md:px-4 border border-cyan-500/40 text-cyan-300 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-700/50 transition-colors"
            aria-label="Change language"
            title={lang === 'zh-CN' ? '选择语言' : 'Select Language'}
          >
            <FaGlobe />
            {lang.toUpperCase()}
          </button>

          {userAddress ? (
            <>
              {/* 4. 使用 t() */}
              <button
                onClick={() => setShowNetModal(true)}
                className="btn-shine flex items-center gap-2 h-9 md:h-10 px-3 md:px-4 border border-green-500 text-green-400 rounded-lg text-xs md:text-sm font-medium hover:bg-green-500/10 transition-colors"
                title="Switch Network"
              >
                {getNetIcon(network)}
                <span className="hidden sm:inline">{network?.name || t('header.network')}</span>
              </button>

              <button 
                onClick={disconnectWallet}
                className="btn-shine bg-cyan-500 text-black h-9 md:h-10 px-3 md:px-4 rounded-lg text-xs md:text-sm font-mono font-bold hover:bg-cyan-400 transition-colors flex items-center gap-2"
                title={t('header.disconnect')}
              >
                <FaWallet className="hidden sm:inline" />
                {`${userAddress.substring(0, 6)}...${userAddress.substring(userAddress.length - 4)}`}
              </button>
            </>
          ) : (
            <button
              onClick={connectWallet}
              className="btn-shine bg-cyan-500 text-white font-bold h-9 md:h-10 px-3 md:px-4 rounded-lg text-xs md:text-sm hover:bg-cyan-600 transition-colors shadow-md shadow-cyan-500/20"
            >
              {t('header.connectWallet')}
            </button>
          )}
        </div>
      </header>

      {showLangModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowLangModal(false)} />
          <div className="relative z-50 bg-slate-900/90 border border-cyan-500/40 rounded-xl p-6 w-80 shadow-xl shadow-cyan-500/10">
            <h4 className="text-lg font-bold mb-4 text-center text-cyan-300">{lang === 'zh-CN' ? '选择语言' : 'Select Language'}</h4>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => chooseLang('zh-CN')} className={`py-3 rounded-lg border ${lang === 'zh-CN' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-gray-300 hover:border-cyan-500/50'}`}>中文</button>
              <button onClick={() => chooseLang('en')} className={`py-3 rounded-lg border ${lang === 'en' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-gray-300 hover:border-cyan-500/50'}`}>English</button>
              <button onClick={() => chooseLang('de')} className={`py-3 rounded-lg border ${lang === 'de' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-gray-300 hover:border-cyan-500/50'}`}>Deutsch</button>
              <button onClick={() => chooseLang('es')} className={`py-3 rounded-lg border ${lang === 'es' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-gray-300 hover:border-cyan-500/50'}`}>Español</button>
              <button onClick={() => chooseLang('ja')} className={`py-3 rounded-lg border ${lang === 'ja' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-gray-300 hover:border-cyan-500/50'}`}>日本語</button>
              <button onClick={() => chooseLang('ko')} className={`py-3 rounded-lg border ${lang === 'ko' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300' : 'border-slate-700 text-gray-300 hover:border-cyan-500/50'}`}>한국어</button>
            </div>
            <button onClick={() => setShowLangModal(false)} className="mt-5 w-full py-2 rounded-lg bg-slate-800 border border-slate-700 text-gray-300 hover:bg-slate-700">
              {lang === 'zh-CN' ? '关闭' : 'Close'}
            </button>
          </div>
        </div>
      )}

      {showNetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowNetModal(false)} />
          <div className="relative z-50 bg-slate-900/90 border border-green-500/40 rounded-xl p-6 w-96 shadow-xl shadow-green-500/10">
            <h4 className="text-lg font-bold mb-4 text-center text-green-300">Select Network</h4>
            <div className="space-y-2 max-h-80 overflow-auto">
              {supportedNetworks?.map((n) => (
                <button
                  key={n.chainId}
                  onClick={async () => { await switchNetwork(n.chainId); setShowNetModal(false); }}
                  className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg border transition-colors ${network?.chainId?.toLowerCase() === n.chainId.toLowerCase() ? 'border-green-500 bg-green-500/10 text-green-300' : 'border-slate-700 text-gray-300 hover:border-green-500/50'}`}
                >
                  {getNetIcon(n)}
                  <span className="font-medium">{n.name}</span>
                </button>
              ))}
            </div>
            <button onClick={() => setShowNetModal(false)} className="mt-5 w-full py-2 rounded-lg bg-slate-800 border border-slate-700 text-gray-300 hover:bg-slate-700">Close</button>
          </div>
        </div>
      )}
    </>
  );
}