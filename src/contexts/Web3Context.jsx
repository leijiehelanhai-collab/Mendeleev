// src/contexts/Web3Context.jsx
// (已升级：添加了“自制 i18n” 状态)

import { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import { DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI } from '../constants';

// 1. 创建 Context
const Web3Context = createContext(null);

// 2. 创建 Provider
export const Web3Provider = ({ children }) => {
  // --- (Web3 状态 - 保持不变) ---
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [userAddress, setUserAddress] = useState(null);
  const [dappContract, setDappContract] = useState(null);
  const [tokenContract, setTokenContract] = useState(null);
  const [isActivated, setIsActivated] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);

  // --- (这是修复 1) ---
  // 添加“语言”状态
  // (自动检测浏览器语言，如果是中文，则用'zh-CN'，否则用 'en')
  // const defaultLang = navigator.language.startsWith('zh') ? 'zh-CN' : 'en';
  const [lang, setLang] = useState('en');
  // const [lang, setLang] = useState(defaultLang);
  
  // 添加“切换语言”函数
  const toggleLanguage = () => {
    const newLang = lang === 'zh-CN' ? 'en' : 'zh-CN';
    setLang(newLang);
  };
  // --- (修复结束) ---


  // --- 核心函数 1: 连接钱包 (保持不变) ---
  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert("请安装 MetaMask!");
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
      alert("连接钱包失败，请刷新页面重试。");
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


  // --- (这是修复 2) ---
  // --- 封装"公文包" (添加 lang 和 toggleLanguage) ---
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
    
    // (新) 把“语言”添加到公文包
    lang,
    toggleLanguage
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