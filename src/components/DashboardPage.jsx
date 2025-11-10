// src/components/DashboardPage.jsx
// (全新 V3 布局 - 实现了 "image_1928d8.jpg" 风格)

import { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { ethers } from 'ethers';
import { FaUsers, FaBolt, FaHammer, FaCoins, FaMoneyBillWave } from 'react-icons/fa'; // 导入新图标

// 辅助函数 (保持不变)
const formatMmt = (amount) => {
  if (!amount) return "0.00";
  return ethers.formatUnits(amount, 18);
};
const formatPower = (amount) => {
  if (!amount) return "0";
  return amount.toString();
};

// 玻璃卡片样式 (保持不变)
const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10 p-6";

// (新) 顶级数据的小方框组件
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

// (新) 挖矿规则面板
const MiningRulesPanel = () => (
  <div className={glassCardStyle}>
    <h3 className="text-xl font-bold mb-4">挖矿规则</h3>
    <ul className="space-y-3 text-gray-300 list-decimal list-outside ml-5">
      <li>每个用户线性产出，无时无刻都可以领取收益。</li>
      <li>每个用户需要 0.01 tBNB 才能激活矿机。</li>
      <li>
        邀请收益为：邀请一个直接下级返 0.004 tBNB 并增加 1 个算力；
        邀请一个间接下级返 0.002 tBNB。
      </li>
      <li>邀请收益由合约自动执行并即时到账，无需审核。</li>
      <li>此挖矿系统目前仅支持 BNB 测试网，主网待开发。</li>
    </ul>
  </div>
);

// (新) 挖矿面板 (包含“我的挖矿”)
const MiningPanel = ({ pendingMmt, onClaim, isLoadingClaim }) => (
  <div className={glassCardStyle}>
    <h3 className="text-xl font-bold mb-4">挖矿面板</h3>
    <div className="flex flex-col justify-between items-center bg-slate-900/70 p-4 rounded-lg mb-4 h-48">
      <div className="text-sm text-gray-400">待领取收益</div>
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
        {isLoadingClaim ? "领取中..." : "全部领取"}
      </button>
    </div>
  </div>
);


export default function DashboardPage() {
  const { userAddress, dappContract, tokenContract } = useWeb3();

  // (状态定义 - 保持不变)
  const [globalStats, setGlobalStats] = useState({ /* ... */ });
  const [userStats, setUserStats] = useState({ /* ... */ });
  const [isLoadingClaim, setIsLoadingClaim] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // (fetchData, handleClaim, useEffect - 保持不变)
  const fetchData = async () => {
    if (!dappContract || !tokenContract || !userAddress) return;
    setIsLoadingData(true);
    try {
      const globalDataPromise = Promise.all([
        dappContract.totalMiners(),
        dappContract.totalMiningPower(),
        tokenContract.totalSupply()
      ]);
      const userDataPromise = Promise.all([
        dappContract.users(userAddress),
        dappContract.getPendingMmt(userAddress)
      ]);
      const [globalResults, userResults] = await Promise.all([
        globalDataPromise,
        userDataPromise
      ]);
      const [miners, power, supply] = globalResults;
      setGlobalStats({
        totalMiners: miners.toString(),
        totalMiningPower: formatPower(power),
        totalMmtSupply: formatMmt(supply)
      });
      const [userData, pendingMmt] = userResults;
      setUserStats({
        myMiningPower: formatPower(userData.miningPower),
        myL1Referrals: userData.directReferrals.toString(),
        myL2Referrals: userData.L2Referrals.toString(),
        myPendingMmt: formatMmt(pendingMmt)
      });
    } catch (error) {
      console.error("加载数据失败:", error);
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleClaim = async () => {
    if (!dappContract) return;
    setIsLoadingClaim(true);
    try {
      const tx = await dappContract.claimMiningRewards();
      await tx.wait(); 
      alert("领取成功!");
      fetchData(); 
    } catch (error) {
      console.error("领取失败:", error);
      alert("领取失败，可能你暂时没有可领取的收益。");
    } finally {
      setIsLoadingClaim(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); 
    return () => clearInterval(interval); 
  }, [dappContract, tokenContract, userAddress]); 

  // (Referral Link - 保持不变)
  const referralLink = `${window.location.origin}?ref=${userAddress}`;
  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    alert("推荐链接已复制到剪贴板！");
  };

  // (Loading UI - 保持不变)
  if (isLoadingData && globalStats.totalMiners === "0") {
    return <div className="text-center text-cyan-400">正在加载DApp数据...</div>;
  }

  // --- (这是全新的 V3 布局) ---
  return (
    <div className="flex flex-col gap-6">
      
      {/* 1. 顶部全局数据 (4 个方框) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsBox 
          icon={FaUsers} 
          label="总矿工数" 
          value={globalStats.totalMiners} 
        />
        <StatsBox 
          icon={FaBolt} 
          label="全网总算力" 
          value={globalStats.totalMiningPower} 
        />
        <StatsBox 
          icon={FaCoins} 
          label="MMT 总产出" 
          value={parseFloat(globalStats.totalMmtSupply).toFixed(2)} 
        />
        <StatsBox 
          icon={FaMoneyBillWave} 
          label="挖矿费用" 
          value="0.01 tBNB" 
        />
      </div>
      
      {/* 2. 中间主面板 (挖矿 vs 规则) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MiningPanel 
          pendingMmt={userStats.myPendingMmt}
          onClaim={handleClaim}
          isLoadingClaim={isLoadingClaim}
        />
        <MiningRulesPanel />
      </div>

      {/* 3. 底部数据 (我的数据 vs 推荐链接) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* "我的数据" 面板 */}
        <div className={glassCardStyle}>
          <h3 className="text-xl font-bold mb-4">我的数据</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">我的算力:</span>
              <span className="font-bold">{userStats.myMiningPower}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">L1 推荐:</span>
              <span className="font-bold">{userStats.myL1Referrals} 人</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">L2 推荐:</span>
              <span className="font-bold">{userStats.myL2Referrals} 人</span>
            </div>
          </div>
        </div>
        
        {/* "推荐链接" 面板 */}
        <div className={glassCardStyle}>
           <label htmlFor="referral" className="block text-xl font-bold mb-4">
             我的推荐链接
           </label>
           <div className="flex space-x-2">
              <input
                id="referral"
                type="text"
                readOnly
                value={referralLink}
                className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-gray-300 text-sm"
                onClick={(e) => e.target.select()}
              />
              <button
                onClick={copyToClipboard}
                className="bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-600"
              >
                复制
              </button>
           </div>
        </div>
      </div>

    </div>
  );
}