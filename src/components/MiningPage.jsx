// src/components/MiningPage.jsx
import { useWeb3 } from '../contexts/Web3Context';
import ActivatePage from './ActivatePage';
import DashboardPage from './DashboardPage';
import { getTranslations } from '../translations'; 

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10";

// 加载中的 UI
const LoadingSpinner = () => {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 
  return (
    <div className={`flex justify-center items-center p-16 ${glassCardStyle}`}>
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
      <span className="ml-4 text-gray-300">{t('loading.checking')}</span>
    </div>
  );
};

// 未连接时的 UI
const ConnectPrompt = () => {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 
  return (
    <div className={`text-center p-12 max-w-lg mx-auto ${glassCardStyle}`}>
      <h2 className="text-3xl font-bold mb-4 text-cyan-400">{t('prompt.welcome')}</h2>
      <p className="text-gray-300 mb-6">{t('prompt.connect')}</p>
    </div>
  );
};

export default function MiningPage() {
  const { userAddress, isActivated, isLoadingStatus } = useWeb3();
  if (!userAddress) { return <ConnectPrompt />; }
  if (isLoadingStatus) { return <LoadingSpinner />; }
  if (isActivated) { return <DashboardPage />; }
  return <ActivatePage />;
}