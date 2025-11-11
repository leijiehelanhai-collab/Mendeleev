// src/components/NodesPage.jsx
import { useState } from 'react'; 
import { useWeb3 } from '../contexts/Web3Context';
import { FaCheckCircle, FaUsers, FaStar, FaTimes } from 'react-icons/fa'; 
import { SiTether } from 'react-icons/si'; 
import { ethers } from 'ethers';
import { DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI } from '../constants';
import { getTranslations } from '../translations'; 

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border rounded-lg shadow-xl shadow-cyan-500/10 p-6";

// 辅助组件: NodeCard
const NodeCard = ({ title, price, benefits, isFeatured = false }) => {
  const { userAddress, connectWallet, lang } = useWeb3(); 
  const t = getTranslations(lang); 
  return (
    <div className={` ${glassCardStyle} flex flex-col h-full ${isFeatured ? 'border-cyan-500 shadow-cyan-500/20' : 'border-slate-700'}`}>
      <h3 className={`text-2xl font-bold mb-4 ${isFeatured ? 'text-cyan-400' : 'text-white'}`}> {title} </h3>
      <div className="flex items-center gap-3 mb-6">
        <SiTether className="text-green-500 text-4xl" />
        <div>
          <span className="text-4xl font-bold">{price.toLocaleString()}</span>
          <span className="text-lg text-gray-400 ml-2">USDT</span>
        </div>
      </div>
      <ul className="space-y-3 text-gray-300 mb-8 flex-grow">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-center gap-3">
            <FaCheckCircle className="text-cyan-400" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
      {userAddress ? (
        <button className="w-full font-bold py-3 px-6 rounded-lg transition-colors bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20">
          {t('nodes.buy_button')}
        </button>
      ) : (
        <button onClick={connectWallet} className="w-full font-bold py-3 px-6 rounded-lg transition-colors bg-slate-700 hover:bg-slate-600 text-white">
          {t('nodes.connect_wallet_button')}
        </button>
      )}
    </div>
  );
};

// 辅助组件: RewardCard
const RewardCard = ({ title, requirement, reward, icon: Icon, onButtonClick }) => {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 
  return (
    <div className={`${glassCardStyle} flex flex-col h-full border-cyan-500/30`}>
      <div className="flex items-center gap-4 mb-4">
        <Icon className="text-cyan-400 text-4xl" />
        <div>
          <h3 className="text-xl font-bold text-cyan-400">{title}</h3>
          <p className="text-lg font-bold">{requirement}</p>
        </div>
      </div>
      <p className="text-gray-300 mb-6 flex-grow"> {reward} </p>
      <button 
        onClick={onButtonClick}
        className="w-full font-bold py-3 px-6 rounded-lg transition-colors bg-slate-700 hover:bg-slate-600 text-white"
      >
        {t('nodes.team_button')}
      </button>
    </div>
  );
};

// 辅助组件: TeamStatsModal
const TeamStatsModal = ({ isOpen, onClose, stats, isLoading }) => {
  if (!isOpen) return null;
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className={`relative max-w-sm w-full ${glassCardStyle} border-cyan-500`}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <FaTimes className="text-2xl" />
        </button>
        <h2 className="text-2xl font-bold text-center mb-6 text-cyan-400">
          {t('nodes.team_modal_title')}
        </h2>
        {isLoading ? (
          <div className="text-center p-8">{t('nodes.team_loading')}</div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-900/70 p-4 rounded-lg">
              <span className="text-gray-300">{t('nodes.team_l1')}</span>
              <span className="text-2xl font-bold text-white">{stats.l1}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-900/70 p-4 rounded-lg">
              <span className="text-gray-300">{t('nodes.team_l2')}</span>
              <span className="text-2xl font-bold text-white">{stats.l2}</span>
            </div>
            <div className="flex justify-between items-center bg-cyan-500/20 border border-cyan-500 p-4 rounded-lg">
              <span className="text-cyan-300 font-bold">{t('nodes.team_total')}</span>
              <span className="text-3xl font-bold text-cyan-300">{stats.total}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- 主组件 ---
export default function NodesPage() {
  const { provider, userAddress, lang , showToast} = useWeb3(); 
  const t = getTranslations(lang); 
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [teamStats, setTeamStats] = useState({ l1: '0', l2: '0', total: '0' });
  const [isLoadingStats, setIsLoadingStats] = useState(false);

  const fetchTeamStats = async () => {
    if (!provider || !userAddress) {
      showToast(t('nodes.connect_wallet_button'),'error'); 
      return;
    }
    setIsLoadingStats(true);
    try {
      const readOnlyDappContract = new ethers.Contract(DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, provider);
      const userData = await readOnlyDappContract.users(userAddress);
      const l1 = parseInt(userData.directReferrals.toString());
      const l2 = parseInt(userData.L2Referrals.toString());
      setTeamStats({
        l1: String(l1),
        l2: String(l2),
        total: String(l1 + l2) 
      });
    } catch (error) {
      console.error("获取团队数据失败:", error);
      showToast(t('dashboard.alert.fetch_team_fail'),'error'); 
    }
    setIsLoadingStats(false);
  };
  
  const openModal = () => {
    if (!userAddress) {
      showToast(t('nodes.connect_wallet_button'),'error'); 
      return;
    }
    setIsModalOpen(true);
    fetchTeamStats(); 
  };
  const closeModal = () => setIsModalOpen(false);

  // (新) 翻译数据
  const nodeData = [
    { title: t('nodes.n1_title'), price: 100, benefits: [ t('nodes.n1_b1'), t('nodes.n1_b2'), t('nodes.n1_b3'), t('nodes.n1_b4') ], isFeatured: false },
    { title: t('nodes.n2_title'), price: 500, benefits: [ t('nodes.n2_b1'), t('nodes.n2_b2'), t('nodes.n2_b3'), t('nodes.n2_b4') ], isFeatured: false },
    { title: t('nodes.n3_title'), price: 1200, benefits: [ t('nodes.n3_b1'), t('nodes.n3_b2'), t('nodes.n3_b3'), t('nodes.n3_b4') ], isFeatured: false },
    { title: t('nodes.n4_title'), price: 2400, benefits: [ t('nodes.n4_b1'), t('nodes.n4_b2'), t('nodes.n4_b3'), t('nodes.n4_b4') ], isFeatured: true }
  ];
  const rewardData = [
    { title: t('nodes.r1_title'), requirement: t('nodes.r1_req'), reward: t('nodes.r1_desc'), icon: FaUsers },
    { title: t('nodes.r2_title'), requirement: t('nodes.r2_req'), reward: t('nodes.r2_desc'), icon: FaUsers },
    { title: t('nodes.r3_title'), requirement: t('nodes.r3_req'), reward: t('nodes.r3_desc'), icon: FaUsers },
    { title: t('nodes.r4_title'), requirement: t('nodes.r4_req'), reward: t('nodes.r4_desc'), icon: FaStar }
  ];

  return (
    <div className="flex flex-col gap-16 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-center mb-8 text-white">
          {t('nodes.title_buy')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {nodeData.map((node) => (
            <NodeCard key={node.title} {...node} />
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-center mb-8 text-cyan-400">
          {t('nodes.title_reward')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rewardData.map((reward) => (
            <RewardCard key={reward.title} {...reward} onButtonClick={openModal} />
          ))}
        </div>
      </div>
      <TeamStatsModal
        isOpen={isModalOpen}
        onClose={closeModal}
        stats={teamStats}
        isLoading={isLoadingStats}
      />
    </div>
  );
}