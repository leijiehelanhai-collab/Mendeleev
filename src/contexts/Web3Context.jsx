// src/contexts/Web3Context.jsx
// (已升级：添加了全局 Toast 弹窗)

import { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import { DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI } from '../constants';

// 1. 创建 Context
const Web3Context = createContext(null);

// 2. 创建 Provider
export const Web3Provider = ({ children }) => {
  // --- (Web3 状态) ---
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [userAddress, setUserAddress] = useState(null);
  const [dappContract, setDappContract] = useState(null);
  const [tokenContract, setTokenContract] = useState(null);
  const [isActivated, setIsActivated] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || (navigator.language && navigator.language.startsWith('zh') ? 'zh-CN' : 'en');
    } catch (_) {
      return 'en';
    }
  });
  
  // --- (这是新代码 1) ---
  // 添加 Toast 状态
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  // 添加 "显示 Toast" 函数
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    // 3 秒后自动关闭
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 3000);
  };
  // --- (新代码 1 结束) ---

  const toggleLanguage = () => {
    const newLang = lang === 'zh-CN' ? 'en' : 'zh-CN';
    setLang(newLang);
  };
  const setLanguage = (code) => {
    setLang(code);
  };

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang);
    } catch (_) {}
  }, [lang]);

  // --- 核心函数 1: 连接钱包 ---
  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      // (修改点)
      showToast("请安装 MetaMask!", 'error');
      return;
    }
    try {
      const web3Provider = new ethers.BrowserProvider(window.ethereum);
      setProvider(web3Provider);
      
      const web3Signer = await web3Provider.getSigner();
      setSigner(web3Signer);
      
      const address = await web3Signer.getAddress();
      setUserAddress(address);
      
      const dappContractInstance = new ethers.Contract(DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, web3Signer);
      setDappContract(dappContractInstance);
      
      const tokenContractInstance = new ethers.Contract(TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI, web3Signer);
      setTokenContract(tokenContractInstance);
      
    } catch (error) {
      console.error("连接钱包失败:", error);
      // (修改点)
      showToast("连接钱包失败，请重试。", 'error');
    }
  };

  // --- 核心函数 2: 断开连接 (保持不变) ---
  const disconnectWallet = () => {
    console.log("正在断开钱包...");
    setProvider(null);
    setSigner(null);
    setUserAddress(null);
    setDappContract(null);
    setTokenContract(null);
  };

  // --- 核心函数 3: 检查激活状态 (保持不变) ---
  const checkActivationStatus = async () => {
    if (dappContract && userAddress) { 
      try {
        setIsLoadingStatus(true); 
        console.log("正在检查用户激活状态...");
        const userData = await dappContract.users(userAddress);
        setIsActivated(userData.isActivated);
        console.log("检查完成: isActivated =", userData.isActivated);
      } catch (e) {
        console.error("检查激活状态失败:", e);
        setIsActivated(false);
      } finally {
        setIsLoadingStatus(false);
      }
    } else {
      setIsLoadingStatus(false);
      setIsActivated(false);
    }
  };
  
  // --- 自动化: 检查激活状态 (保持不变) ---
  useEffect(() => {
    checkActivationStatus();
  }, [dappContract, userAddress]); 


  // --- (这是新代码 2) ---
  // --- 封装"公文包" (添加 toast 和 showToast) ---
  const value = {
    // (Web3)
    provider,
    signer,
    userAddress,
    dappContract,
    tokenContract,
    isActivated,
    isLoadingStatus, 
    connectWallet,
    disconnectWallet, 
    checkActivationStatus,
    
    // (语言)
     lang,
    toggleLanguage,
    setLanguage,
    
    // (新) 把“弹窗”添加到公文包
    toast,
    showToast
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};

// 3. 创建"钩子" (保持不变)
export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error("useWeb3 必须在 Web3Provider 内部使用");
  }
  return context;
};