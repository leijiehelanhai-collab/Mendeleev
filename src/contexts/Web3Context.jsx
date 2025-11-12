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
      return localStorage.getItem('lang') || 'en';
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
  const switchToRequiredNetwork = async () => switchNetwork(requiredChainId);

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang);
    } catch (_) {}
  }, [lang]);

  const supportedNetworks = [
    {
      chainId: '0x1',
      name: 'Ethereum',
      rpcUrls: ['https://rpc.ankr.com/eth'],
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
      blockExplorerUrls: ['https://etherscan.io']
    },
    {
      chainId: '0x38',
      name: 'BNB Smart Chain',
      rpcUrls: ['https://bsc-dataseed.binance.org'],
      nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
      blockExplorerUrls: ['https://bscscan.com']
    },
    {
      chainId: '0x61',
      name: 'BNB Testnet',
      rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545/'],
      nativeCurrency: { name: 'BNB', symbol: 'tBNB', decimals: 18 },
      blockExplorerUrls: ['https://testnet.bscscan.com']
    },
    {
      chainId: '0x89',
      name: 'Polygon',
      rpcUrls: ['https://polygon-rpc.com'],
      nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
      blockExplorerUrls: ['https://polygonscan.com']
    },
    {
      chainId: '0xa86a',
      name: 'Avalanche',
      rpcUrls: ['https://api.avax.network/ext/bc/C/rpc'],
      nativeCurrency: { name: 'AVAX', symbol: 'AVAX', decimals: 18 },
      blockExplorerUrls: ['https://snowtrace.io']
    },
    {
      chainId: '0xa4b1',
      name: 'Arbitrum One',
      rpcUrls: ['https://arb1.arbitrum.io/rpc'],
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
      blockExplorerUrls: ['https://arbiscan.io']
    },
    {
      chainId: '0xa',
      name: 'Optimism',
      rpcUrls: ['https://mainnet.optimism.io'],
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
      blockExplorerUrls: ['https://optimistic.etherscan.io']
    },
    {
      chainId: '0x2105',
      name: 'Base',
      rpcUrls: ['https://mainnet.base.org'],
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
      blockExplorerUrls: ['https://basescan.org']
    },
    {
      chainId: '0xaa36a7',
      name: 'Sepolia',
      rpcUrls: ['https://rpc.sepolia.org'],
      nativeCurrency: { name: 'Sepolia ETH', symbol: 'ETH', decimals: 18 },
      blockExplorerUrls: ['https://sepolia.etherscan.io']
    }
  ];

  const [chainId, setChainId] = useState(null);
  const [network, setNetwork] = useState(null);
  const requiredChainId = '0x61';
  const isSupportedNetwork = !chainId || (chainId && chainId.toLowerCase() === requiredChainId);

  useEffect(() => {
    const initNetwork = async () => {
      if (!provider) return;
      try {
        const net = await provider.getNetwork();
        const hex = '0x' + Number(net.chainId).toString(16);
        setChainId(hex);
        const found = supportedNetworks.find(n => n.chainId.toLowerCase() === hex.toLowerCase());
        setNetwork(found || { chainId: hex, name: `Chain ${Number(net.chainId)}` });
      } catch (_) {}
    };
    initNetwork();
  }, [provider]);

  useEffect(() => {
    if (!window.ethereum) return;
    const handleChainChanged = (_chainId) => {
      setChainId(_chainId);
      const found = supportedNetworks.find(n => n.chainId.toLowerCase() === _chainId.toLowerCase());
      setNetwork(found || { chainId: _chainId, name: _chainId });
      if (provider) {
        const p = new ethers.BrowserProvider(window.ethereum);
        setProvider(p);
        p.getSigner().then(s => setSigner(s)).catch(() => {});
      }
    };
    window.ethereum.on('chainChanged', handleChainChanged);
    return () => {
      try { window.ethereum.removeListener('chainChanged', handleChainChanged); } catch (_) {}
    };
  }, [provider]);

  const switchNetwork = async (targetChainId) => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: targetChainId }]
      });
      showToast('Network switched', 'success');
    } catch (switchError) {
      if (switchError && switchError.code === 4902) {
        const cfg = supportedNetworks.find(n => n.chainId.toLowerCase() === targetChainId.toLowerCase());
        if (!cfg) return;
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: cfg.chainId,
              chainName: cfg.name,
              rpcUrls: cfg.rpcUrls,
              nativeCurrency: cfg.nativeCurrency,
              blockExplorerUrls: cfg.blockExplorerUrls
            }]
          });
          showToast('Network added', 'success');
        } catch (addError) {
          showToast('Add network failed', 'error');
        }
      } else {
        showToast('Switch network failed', 'error');
      }
    }
  };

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
    chainId,
    network,
    supportedNetworks,
    switchNetwork,
    requiredChainId,
    isSupportedNetwork,
    switchToRequiredNetwork,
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