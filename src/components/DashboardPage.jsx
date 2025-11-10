// src/components/DashboardPage.jsx
// (已恢复：纯中文 + 终极 RPC 修复 + V3 布局)

import { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { ethers } from 'ethers';
import { FaUsers, FaBolt, FaCoins, FaMoneyBillWave } from 'react-icons/fa';
// (新) 导入常量，以便创建“只读”合约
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
const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10 p-6";

// 辅助组件: 顶部数据的小方框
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
  return (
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
};

// 辅助组件: 挖矿面板 (包含“我的挖矿”)
const MiningPanel = ({ pendingMmt, onClaim, isLoadingClaim }) => {
  return (
    <div className={glassCardStyle}>
      <h3 className="text-xl font-bold mb-4">我的挖矿</h3>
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
};


// --- 主组件 ---
export default function DashboardPage() {
  const { userAddress, dappContract, provider, tokenContract } = useWeb3();
  
  // (已修复) 状态定义 (包含初始值以防止 NaN)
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

  // 函数: 获取数据 (使用只读 Provider)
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
  
  // 函数: 领取收益 (使用可写 Contract)
  const handleClaim = async () => {
    if (!dappContract) {
      alert("请先连接钱包以领取收益！");
      return;
    }
    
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
  
  // 自动化
  useEffect(() => {
    fetchData(); 
    const interval = setInterval(fetchData, 30000); 
    return () => clearInterval(interval); 
  }, [provider, userAddress]); 
  
  const referralLink = userAddress ? `${window.location.origin}?ref=${userAddress}` : "";
  
  const copyToClipboard = () => {
    if (!userAddress) {
      alert("请先连接钱包");
      return;
    }
    navigator.clipboard.writeText(referralLink);
    alert("推荐链接已复制到剪贴板！");
  };

  // 加载中的 UI
  if (isLoadingData && globalStats.totalMiners === "0") {
    return <div className="text-center text-cyan-400">正在加载DApp数据...</div>;
  }

  // --- (V3 布局) ---
  return (
    <div className="flex flex-col gap-6">
      
      {/* 1. 顶部全局数据 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsBox 
          icon={FaUsers} 
          label="全网矿工总数" 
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
      
      {/* 2. 中间主面板 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MiningPanel 
          pendingMmt={userStats.myPendingMmt}
          onClaim={handleClaim}
          isLoadingClaim={isLoadingClaim}
        />
        <MiningRulesPanel />
      </div>

      {/* 3. 底部数据 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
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
        
        <div className={glassCardStyle}>
           <label htmlFor="referral" className="block text-xl font-bold mb-4">
             我的推荐链接 (分享给朋友):
           </label>
           <div className="flex space-x-2">
              <input
                id="referral"
                type="text"
                readOnly
                value={referralLink}
                placeholder={!userAddress ? "请先连接钱包" : ""}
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