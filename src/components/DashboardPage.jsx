// src/components/DashboardPage.jsx
import { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { ethers } from 'ethers';
import { FaUsers, FaBolt, FaCoins, FaMoneyBillWave } from 'react-icons/fa';

import { getTranslations } from '../translations'; 
import { DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI } from '../constants'; 

// 辅助函数
const formatMmt = (amount) => {
  if (!amount) return "0.00";
  return ethers.formatUnits(amount, 18);
};
const formatPower = (amount) => {
  if (!amount) return "0";
  return amount.toString();
};
const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border rounded-lg shadow-xl shadow-cyan-500/10 p-6";

// 辅助组件: StatsBox
const StatsBox = ({ icon: Icon, label, value }) => (
  <div className={glassCardStyle}>
    <div className="flex items-center gap-4">
      <Icon className="text-cyan-400 text-3xl" />
      <div>
        <div className="text-sm text-gray-400">{label}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
    </div>
  </div>
);

// 辅助组件: 挖矿规则面板
const MiningRulesPanel = () => {
  const { lang } = useWeb3(); // 1. 获取 lang
  const t = getTranslations(lang);
  // (规则是硬编码的中文)
  return (
    <div className={glassCardStyle}>
      {/* 3. 替换硬编码的中文 */}
      <h3 className="text-xl font-bold mb-4">{t('dashboard.rules.title')}</h3>
      <ul className="space-y-3 text-gray-300 list-decimal list-outside ml-5">
        <li>{t('dashboard.rules.li1')}</li>
        <li>{t('dashboard.rules.li2')}</li>
        <li>{t('dashboard.rules.li3')}</li>
        <li>{t('dashboard.rules.li4')}</li>
        <li>{t('dashboard.rules.li5')}</li>
      </ul>
    </div>
  );
};

// 辅助组件: 挖矿面板
const MiningPanel = ({ pendingMmt, onClaim, isLoadingClaim }) => {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 
  return (
    <div className={glassCardStyle}>
      <h3 className="text-xl font-bold mb-4">{t('dashboard.my_mining')}</h3>
      <div className="flex flex-col justify-between items-center bg-slate-900/70 p-4 rounded-lg mb-4 h-48">
        <div className="text-sm text-gray-400">{t('dashboard.pending_rewards')}</div>
        <div className="text-4xl font-bold text-cyan-300 my-4">
          {parseFloat(pendingMmt).toFixed(6)} MMT
        </div>
        <button 
          onClick={onClaim}
          disabled={isLoadingClaim}
          className={`font-bold py-3 px-8 rounded-lg transition-colors w-full shadow-lg shadow-cyan-500/20
            ${isLoadingClaim 
              ? 'bg-gray-600 cursor-not-allowed' 
              : 'bg-cyan-500 hover:bg-cyan-600 text-white'
            }`}
        >
          {isLoadingClaim ? t('dashboard.claiming') : t('dashboard.claim_button')}
        </button>
      </div>
    </div>
  );
};

// --- 主组件 ---
export default function DashboardPage() {
  const { userAddress, dappContract, provider, tokenContract, lang, showToast } = useWeb3(); 
  const t = getTranslations(lang); 
  
  const [globalStats, setGlobalStats] = useState({
    totalMiners: "0",
    totalMiningPower: "0",
    totalMmtSupply: "0.00"
  });
  const [userStats, setUserStats] = useState({
    myMiningPower: "0",
    myL1Referrals: "0",
    myL2Referrals: "0",
    myPendingMmt: "0.000"
  });
  const [isLoadingClaim, setIsLoadingClaim] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const fetchData = async () => {
    if (!provider) return; 
    setIsLoadingData(true);
    try {
      const readOnlyDappContract = new ethers.Contract(DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, provider);
      const readOnlyTokenContract = new ethers.Contract(TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI, provider);
      
      const globalDataPromise = Promise.all([
        readOnlyDappContract.totalMiners(),
        readOnlyDappContract.totalMiningPower(),
        readOnlyTokenContract.totalSupply()
      ]);

      const userDataPromise = userAddress 
        ? Promise.all([
            readOnlyDappContract.users(userAddress),
            readOnlyDappContract.getPendingMmt(userAddress)
          ])
        : Promise.resolve([null, null]); 

      const [globalResults, userResults] = await Promise.all([ globalDataPromise, userDataPromise ]);
      
      const [miners, power, supply] = globalResults;
      setGlobalStats({
        totalMiners: miners.toString(),
        totalMiningPower: formatPower(power),
        totalMmtSupply: formatMmt(supply)
      });
      
      const [userData, pendingMmt] = userResults;
      if (userData) {
        setUserStats({
          myMiningPower: formatPower(userData.miningPower),
          myL1Referrals: userData.directReferrals.toString(),
          myL2Referrals: userData.L2Referrals.toString(),
          myPendingMmt: formatMmt(pendingMmt)
        });
      }
    } catch (error) {
      console.error("加载数据失败 (可能是 RPC 错误):", error);
    } finally {
      setIsLoadingData(false);
    }
  };
  
  const handleClaim = async () => {
    if (!dappContract) {
      showToast(t('dashboard.alert.connect_wallet_claim')); 
      return;
    }
    setIsLoadingClaim(true);
    try {
      const tx = await dappContract.claimMiningRewards(); 
      await tx.wait(); 
      showToast(t('dashboard.alert.claim_success'),'success');
      fetchData(); 
    } catch (error) {
      console.error("领取失败:", error);
      showToast(t('dashboard.alert.claim_fail'),'error');
    } finally {
      setIsLoadingClaim(false);
    }
  };
  
  useEffect(() => {
    fetchData(); 
    const interval = setInterval(fetchData, 30000); 
    return () => clearInterval(interval); 
  }, [provider, userAddress]); 
  
  const referralLink = userAddress ? `${window.location.origin}?ref=${userAddress}` : "";
  
  const copyToClipboard = () => {
    if (!userAddress) {
      showToast(t('dashboard.alert.connect_wallet_referral'),'error'); 
      return;
    }
    navigator.clipboard.writeText(referralLink);
    showToast(t('dashboard.alert.copy_success'),'success');
  };

  

  if (isLoadingData && globalStats.totalMiners === "0") {
    return <div className="text-center text-cyan-400">{t('dashboard.loading')}</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsBox icon={FaUsers} label={t('dashboard.global_miners')} value={globalStats.totalMiners} />
        <StatsBox icon={FaBolt} label={t('dashboard.global_power')} value={globalStats.totalMiningPower} />
        <StatsBox icon={FaCoins} label={t('dashboard.global_supply')} value={parseFloat(globalStats.totalMmtSupply).toFixed(2)} />
        <StatsBox icon={FaMoneyBillWave} label={t('dashboard.mining_fee')} value="0.01 tBNB" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MiningPanel pendingMmt={userStats.myPendingMmt} onClaim={handleClaim} isLoadingClaim={isLoadingClaim} />
        <MiningRulesPanel />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={glassCardStyle}>
          <h3 className="text-xl font-bold mb-4">{t('dashboard.my_data')}</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">{t('dashboard.my_power')}</span>
              <span className="font-bold">{userStats.myMiningPower}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">{t('dashboard.l1_referrals')}</span>
              <span className="font-bold">{userStats.myL1Referrals} {t('dashboard.people_unit')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">{t('dashboard.l2_referrals')}</span>
              <span className="font-bold">{userStats.myL2Referrals} {t('dashboard.people_unit')}</span>
            </div>
          </div>
        </div>
        <div className={glassCardStyle}>
           <label htmlFor="referral" className="block text-xl font-bold mb-4">
             {t('dashboard.my_referral_link_sm')}
           </label>
           <div className="flex space-x-2">
              <input
                id="referral"
                type="text"
                readOnly
                value={referralLink}
                placeholder={!userAddress ? t('dashboard.alert.connect_wallet_referral') : ""}
                className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-gray-300 text-sm"
                onClick={(e) => e.target.select()}
              />
              <button
                onClick={copyToClipboard}
                className="bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-600"
              >
                {t('dashboard.copy')}
              </button>
           </div>
        </div>
      </div>

      
    </div>
  );
}