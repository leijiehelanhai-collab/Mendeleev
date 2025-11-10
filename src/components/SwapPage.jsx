// src/components/SwapPage.jsx
import { FaExchangeAlt, FaRocket, FaStopwatch } from 'react-icons/fa'; 
import { IoNotifications } from 'react-icons/io5';
import { useWeb3 } from '../contexts/Web3Context'; 
import { getTranslations } from '../translations'; 

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10";

export default function SwapPage() {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 

  return (
    <div className={`max-w-lg mx-auto p-8 text-center ${glassCardStyle}`}>
      <div className="mx-auto w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500">
        <FaExchangeAlt className="text-cyan-400 text-4xl" />
      </div>
      <h2 className="text-3xl font-bold mt-6 mb-2">{t('swap.title')}</h2>
      <div className="w-full h-px bg-cyan-500/30 mb-4"></div>
      <p className="text-2xl font-bold text-gray-400 mb-4">{t('swap.status')}</p>
      <p className="text-gray-300 mb-8">{t('swap.desc')}</p>
      <div className="space-y-4 text-left">
        <div className="bg-slate-900/70 p-4 rounded-lg flex items-center gap-4">
          <FaExchangeAlt className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-bold">{t('swap.feature1_title')}</h4>
            <p className="text-sm text-gray-400">{t('swap.feature1_desc')}</p>
          </div>
        </div>
        <div className="bg-slate-900/70 p-4 rounded-lg flex items-center gap-4">
          <FaRocket className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-bold">{t('swap.feature2_title')}</h4>
            <p className="text-sm text-gray-400">{t('swap.feature2_desc')}</p>
          </div>
        </div>
        <div className="bg-slate-900/70 p-4 rounded-lg flex items-center gap-4">
          <FaStopwatch className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-bold">{t('swap.feature3_title')}</h4>
            <p className="text-sm text-gray-400">{t('swap.feature3_desc')}</p>
          </div>
        </div>
      </div>
      <button className="mt-8 w-full bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2">
        <IoNotifications />
        {t('swap.button')}
      </button>
    </div>
  );
}