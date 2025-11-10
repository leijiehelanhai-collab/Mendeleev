// src/translations.js
// 这是我们“自制”的、超轻量级的翻译字典

export const translations = {
  // ------------------
  // 中文 (zh)
  // ------------------
  zh: {
    header: {
      connectWallet: "连接钱包",
      disconnect: "点击以断开连接",
      network: "BNB Testnet",
      lang: "EN"
    },
    nav: {
      mining: "挖矿",
      swap: "交换",
      whitepaper: "白皮书",
      docs: "文档"
    },
    prompt: {
      welcome: "欢迎来到 MMT 挖矿",
      connect: "请点击右上角按钮，连接你的钱包以开始。"
    },
    loading: {
      checking: "正在连接钱包并检查状态..."
    },
    activate: {
      title: "激活你的矿机",
      fee: "激活需要 {{fee}} tBNB (不含 Gas)。",
      referrer: "推荐人地址",
      placeholder: "0x... (如果合约允许，可填 0x0)",
      button: "支付 {{fee}} tBNB 激活",
      activating: "激活中...",
      alert: {
        success: "激活成功！",
        fail: "激活失败，请查看控制台"
      }
    },
    dashboard: {
      global_miners: "全网矿工总数",
      global_power: "全网总算力",
      global_supply: "MMT 总产出",
      my_mining: "我的挖矿",
      pending_rewards: "待领取收益",
      claim_button: "全部领取",
      claiming: "领取中...",
      my_data: "我的数据",
      my_power: "我的算力:",
      l1_referrals: "L1 推荐:",
      l2_referrals: "L2 推荐:",
      my_referral_link: "我的推荐链接 (分享给朋友):",
      copy: "复制",
      loading: "正在加载DApp数据...",
      alert: {
        claim_success: "领取成功!",
        claim_fail: "领取失败，可能你暂时没有可领取的收益。",
        copy_success: "推荐链接已复制到剪贴板！"
      }
    },
    swap: {
      title: "代币兑换",
      status: "暂未开放",
      desc: "我们正在开发强大的代币兑换功能，将为您提供安全、快速、低成本的交易体验。敬请期待！",
      feature1_title: "代币兑换",
      feature1_desc: "支持多种代币之间的快速兑换",
      feature2_title: "低滑点交易",
      feature2_desc: "智能路由确保最佳兑换价格",
      feature3_title: "限价订单",
      feature3_desc: "设置目标价格，自动执行交易",
      button: "开放时通知我"
    },
    whitepaper: {
      title: "项目白皮书",
      download: "下载 PDF 版本",
      section1_title: "一、企业及项目概况",
      section1_p1: "(请在这里替换成你自己的白皮书文字)...",
      section1_s1_title: "(一) 发起企业",
      section1_s1_p1: "(请替换文字)...",
      section1_s2_title: "(二) 项目定位",
      section1_s2_p1: "(请替换文字)...",
      box_title: "核心优势:",
      box_li1: "全球顶级合规作支持",
      box_li2: "香港-KBJ协会合规背书",
      box_li3: "(更多优势...)",
      section1_s3_title: "(三) 融资进展",
      section1_s3_p1: "(请替换文字)..."
    }
  },

  // ------------------
  // 英文 (en)
  // ------------------
  en: {
    header: {
      connectWallet: "Connect Wallet",
      disconnect: "Click to disconnect",
      network: "BNB Testnet",
      lang: "中"
    },
    nav: {
      mining: "Mining",
      swap: "Swap",
      whitepaper: "Whitepaper",
      docs: "Docs"
    },
    prompt: {
      welcome: "Welcome to MMT Mining",
      connect: "Please connect your wallet to get started."
    },
    loading: {
      checking: "Connecting wallet & checking status..."
    },
    activate: {
      title: "Activate Your Miner",
      // (注意：我们不支持 {{fee}} 变量了，保持简单)
      fee: "Activation costs 0.01 tBNB (plus gas).",
      referrer: "Referrer Address",
      placeholder: "0x... (or 0x0 if allowed by contract)",
      button: "Pay 0.01 tBNB to Activate",
      activating: "Activating...",
      alert: {
        success: "Activation Successful!",
        fail: "Activation failed, please check console"
      }
    },
    dashboard: {
      global_miners: "Total Miners",
      global_power: "Total Mining Power",
      global_supply: "Total MMT Supply",
      my_mining: "My Mining",
      pending_rewards: "Pending Rewards",
      claim_button: "Claim All",
      claiming: "Claiming...",
      my_data: "My Data",
      my_power: "My Power:",
      l1_referrals: "L1 Referrals:",
      l2_referrals: "L2 Referrals:",
      my_referral_link: "My Referral Link (Share with friends):",
      copy: "Copy",
      loading: "Loading DApp Data...",
      alert: {
        claim_success: "Claim Successful!",
        claim_fail: "Claim failed. You may have no rewards to claim.",
        copy_success: "Referral link copied to clipboard!"
      }
    },
    swap: {
      title: "Token Swap",
      status: "Coming Soon",
      desc: "We are developing a powerful token swap feature to provide you with a safe, fast, and low-cost trading experience. Stay tuned!",
      feature1_title: "Token Swap",
      feature1_desc: "Support for fast swaps between multiple tokens",
      feature2_title: "Low Slippage Trading",
      feature2_desc: "Smart routing ensures the best swap price",
      feature3_title: "Limit Orders",
      feature3_desc: "Set your target price for automatic execution",
      button: "Notify Me When Live"
    },
    whitepaper: {
      title: "Project Whitepaper",
      download: "Download PDF",
      section1_title: "1. Business and Project Overview",
      section1_p1: "(Please replace with your own whitepaper text)...",
      section1_s1_title: "(A) Sponsoring Enterprise",
      section1_s1_p1: "(Replace text)...",
      section1_s2_title: "(B) Project Positioning",
      section1_s2_p1: "(Replace text)...",
      box_title: "Core Advantages:",
      box_li1: "Top-tier global compliance support",
      box_li2: "Endorsed by HK-KBJ Association",
      box_li3: "(More advantages...)",
      section1_s3_title: "(C) Funding Progress",
      section1_s3_p1: "(Replace text)..."
    }
  }
};