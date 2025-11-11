// src/components/ActivatePage.jsx
import { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { ethers } from 'ethers';
import { ACTIVATION_FEE_ETH } from '../constants';
import { getTranslations } from '../translations'; 

export default function ActivatePage() {
  const { dappContract, checkActivationStatus, lang , showToast} = useWeb3(); 
  const t = getTranslations(lang); 
  const [referrer, setReferrer] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const ref = queryParams.get('ref');
    if (ref && ethers.isAddress(ref)) {
      setReferrer(ref);
    }
  }, []);

  const handleActivate = async () => {
    if (!dappContract) {
      showToast("请先连接钱包 (Signer 未找到)",'error');
      return;
    }
    if (!ethers.isAddress(referrer)) {
      showToast("请输入一个有效的推荐人地址",'error');
      return;
    }
    
    setIsLoading(true);
    try {
      const fee = ethers.parseEther(ACTIVATION_FEE_ETH);
      const tx = await dappContract.activateMining(referrer, { value: fee });
      await tx.wait();
      
      showToast(t('activate.alert.success'),'success'); 
      checkActivationStatus(); 
    } catch (error) {
      console.error("激活失败:", error);
      showToast(t('activate.alert.fail'),'error'); 
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="text-center p-8 md:p-12 bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-cyan-400">{t('activate.title')}</h2>
      
      <p className="text-gray-300 mb-6">
        {t('activate.fee', { fee: ACTIVATION_FEE_ETH })}
      </p>
      
      <div className="mb-4">
        <label htmlFor="referrer" className="block text-left text-sm font-medium text-gray-300 mb-2">
          {t('activate.referrer')}
        </label>
        <input
          type="text"
          id="referrer"
          value={referrer}
          onChange={(e) => setReferrer(e.target.value)}
          placeholder={t('activate.placeholder')}
          className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>
      
      <button
        onClick={handleActivate}
        disabled={isLoading}
        className={`w-full font-bold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-cyan-500/20
          ${isLoading 
            ? 'bg-gray-600 cursor-not-allowed' 
            : 'bg-cyan-500 hover:bg-cyan-600 text-white'
          }`}
      >
        {isLoading 
          ? t('activate.activating') 
          : t('activate.button', { fee: ACTIVATION_FEE_ETH })}
      </button>
    </div>
  );
}