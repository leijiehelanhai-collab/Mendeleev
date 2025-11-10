// src/contexts/Web3Context.jsx
// (已恢复：移除了“网络切换”功能)

import { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import { DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI } from '../constants';

// (已移除) TARGET_NETWORK 常量

// 1. 创建 Context
const Web3Context = createContext(null);

// 2. 创建 Provider
export const Web3Provider = ({ children }) => {
  // --- 状态变量 ---
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [userAddress, setUserAddress] = useState(null);
  const [dappContract, setDappContract] = useState(null);
  const [tokenContract, setTokenContract] = useState(null);
  const [isActivated, setIsActivated] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);

  // (已移除) "network" 和 "isCorrectNetwork" 状态

  // --- 核心函数 1: 连接钱包 (已恢复) ---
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
      
      // (已恢复) 连接时立即创建合约实例
      const dappContractInstance = new ethers.Contract(DAPP_CONTRACT_ADDRESS, DAPP_CONTRACT_ABI, web3Signer);
      setDappContract(dappContractInstance);
      
      const tokenContractInstance = new ethers.Contract(TOKEN_CONTRACT_ADDRESS, TOKEN_CONTRACT_ABI, web3Signer);
      setTokenContract(tokenContractInstance);
      
    } catch (error) {
      console.error("连接钱包失败:", error);
      alert("连接钱包失败，请刷新页面重试。");
    }
  };

  // (已移除) "switchNetwork" 函数

  // --- 核心函数 2: 断开连接 (已恢复) ---
  const disconnectWallet = () => {
    console.log("正在断开钱包...");
    setProvider(null);
    setSigner(null);
    setUserAddress(null);
    setDappContract(null);
    setTokenContract(null);
  };

  // --- 核心函数 3: 检查激活状态 (已恢复) ---
  const checkActivationStatus = async () => {
    // (已恢复) 移除了 "isCorrectNetwork" 检查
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
  
  // (已移除) "chainChanged" 监听

  // (已移除) 依赖 "isCorrectNetwork" 的 useEffect

  // --- 自动化: 检查激活状态 (已恢复) ---
  useEffect(() => {
    checkActivationStatus();
  }, [dappContract, userAddress]); // (已恢复) 移除了 "isCorrectNetwork"


  // --- 封装"公文包" (已恢复) ---
  const value = {
    provider,
    signer,
    userAddress,
    dappContract,
    tokenContract,
    isActivated,
    isLoadingStatus, 
    // (已移除) network, isCorrectNetwork
    
    connectWallet,
    disconnectWallet, 
    checkActivationStatus
    // (已移除) switchNetwork
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};

// 3. 创建"钩子" (这个必须在，修复了你之前的 bug)
export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error("useWeb3 必须在 Web3Provider 内部使用");
  }
  return context;
};