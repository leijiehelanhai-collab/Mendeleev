// src/translations.js
// 我们的“终极”、“无库”翻译字典

// 这是一个“助手”函数，用于处理 {{fee}} 这样的变量
// 它会把 "激活需要 {{fee}} tBNB" 变成 "激活需要 0.01 tBNB"
const interpolate = (str, values) => {
  if (!str) return "";
  return str.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
    return values[key] !== undefined ? values[key] : match;
  });
};

const translations = {
  // --- 简体中文 ---
  'zh-CN': {
    header: {
      connectWallet: "连接钱包",
      disconnect: "点击以断开连接",
      network: "BNB Testnet",
      lang: "EN"
    },
    nav: {
      mining: "挖矿",
      swap: "交换",
      nodes: "节点",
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
      mining_fee: "挖矿费用",
      my_mining: "我的挖矿",
      pending_rewards: "待领取收益",
      claim_button: "全部领取",
      claiming: "领取中...",
      my_data: "我的数据",
      my_power: "我的算力:",
      l1_referrals: "L1 推荐:",
      l2_referrals: "L2 推荐:",
      people_unit: "人",
      my_referral_link: "我的推荐链接 (分享给朋友):",
      my_referral_link_sm: "我的推荐链接",
      copy: "复制",
      loading: "正在加载DApp数据...",
      alert: {
        claim_success: "领取成功!",
        claim_fail: "领取失败，可能你暂时没有可领取的收益。",
        copy_success: "推荐链接已复制到剪贴板！",
        connect_wallet_claim: "请先连接钱包以领取收益！",
        connect_wallet_referral: "请先连接钱包",
        fetch_team_fail: "获取团队数据失败"
      },

      rules: {
        title: "挖矿规则",
        li1: "每个用户线性产出，无时无刻都可以领取收益。",
        li2: "每个用户需要 0.01 tBNB 才能激活矿机。",
        li3: "邀请收益为：邀请一个直接下级返 0.004 tBNB 并增加 1 个算力；邀请一个间接下级返 0.002 tBNB。",
        li4: "邀请收益由合约自动执行并即时到账，无需审核。",
        li5: "此挖矿系统目前仅支持 BNB 测试网，主网待开发。"
      }
    },
    
    nodes: {
      title_buy: "节点购买",
      title_reward: "团队奖励",
      buy_button: "购买节点 (暂未开放)",
      connect_wallet_button: "请连接钱包",
      team_button: "查看我的团队",
      team_modal_title: "团队人数汇总",
      team_loading: "正在加载...",
      team_l1: "直接下级 (L1) 人数:",
      team_l2: "间接下级 (L2) 人数:",
      team_total: "团队总人数 (L1+L2):",
      n1_title: "普通节点",
      n1_b1: "参与DAO治理决策的投票权",
      n1_b2: "获得生态链游的初级身份",
      n1_b3: "10%交易手续费分红",
      n1_b4: "立刻获得100点算力加成",
      n2_title: "中级节点",
      n2_b1: "参与DAO治理决策的投票权",
      n2_b2: "获得生态链游的中级身份",
      n2_b3: "20%交易手续费分红",
      n2_b4: "立刻获得500点算力加成",
      n3_title: "高级节点",
      n3_b1: "参与DAO治理决策的投票权",
      n3_b2: "获得生态链游的高级身份",
      n3_b3: "30%交易手续费分红",
      n3_b4: "立刻获得1200点算力加成",
      n4_title: "创世节点",
      n4_b1: "参与DAO治理决策的投票权",
      n4_b2: "获得生态链游的创世身份",
      n4_b3: "50%交易手续费分红",
      n4_b4: "立刻获得2400点算力加成",
      r1_title: "普通节点奖励",
      r1_req: "团队人数满 100 人",
      r1_desc: "系统自动赠送 1 个“普通节点”",
      r2_title: "中级节点奖励",
      r2_req: "团队人数满 500 人",
      r2_desc: "系统自动赠送 1 个“中级节点”",
      r3_title: "高级节点奖励",
      r3_req: "团队人数满 1200 人",
      r3_desc: "系统自动赠送 1 个“高级节点”",
      r4_title: "创世节点奖励",
      r4_req: "团队人数满 2400 人",
      r4_desc: "系统自动赠送 1 个“创世节点”"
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

  // --- 英文 ---
  'en': {
    header: {
      connectWallet: "Connect Wallet",
      disconnect: "Click to disconnect",
      network: "BNB Testnet",
      lang: "中"
    },
    nav: {
      mining: "Mining",
      swap: "Swap",
      nodes: "Nodes",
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
      fee: "Activation costs {{fee}} tBNB (plus gas).",
      referrer: "Referrer Address",
      placeholder: "0x... (or 0x0 if allowed by contract)",
      button: "Pay {{fee}} tBNB to Activate",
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
      mining_fee: "Mining Fee",
      my_mining: "My Mining",
      pending_rewards: "Pending Rewards",
      claim_button: "Claim All",
      claiming: "Claiming...",
      my_data: "My Data",
      my_power: "My Power:",
      l1_referrals: "L1 Referrals:",
      l2_referrals: "L2 Referrals:",
      people_unit: "People",
      my_referral_link: "My Referral Link (Share with friends):",
      my_referral_link_sm: "My Referral Link",
      copy: "Copy",
      loading: "Loading DApp Data...",
      alert: {
        claim_success: "Claim Successful!",
        claim_fail: "Claim failed. You may have no rewards to claim.",
        copy_success: "Referral link copied to clipboard!",
        connect_wallet_claim: "Please connect wallet to claim!",
        connect_wallet_referral: "Please connect wallet first",
        fetch_team_fail: "Failed to fetch team data"
      },
      rules: {
        title: "Mining Rules",
        li1: "Each user earns linearly and can claim rewards at any time.",
        li2: "Each user requires 0.01 tBNB to activate the miner.",
        li3: "Referral Bonus: 0.004 tBNB + 1 Power for L1 referral; 0.002 tBNB for L2 referral.",
        li4: "Referral bonuses are executed automatically by the contract, no audit required.",
        li5: "This system currently only supports BNB Testnet. Mainnet is in development."
      }
    },
    nodes: {
      title_buy: "Node Purchase",
      title_reward: "Team Rewards",
      buy_button: "Purchase Node (Soon)",
      connect_wallet_button: "Please Connect Wallet",
      team_button: "View My Team",
      team_modal_title: "Team Summary",
      team_loading: "Loading...",
      team_l1: "Direct Referrals (L1):",
      team_l2: "Indirect Referrals (L2):",
      team_total: "Total Team (L1+L2):",
      n1_title: "Common Node",
      n1_b1: "DAO governance voting rights",
      n1_b2: "Junior status in eco-chain gaming",
      n1_b3: "10% transaction fee dividend",
      n1_b4: "Gain a 100-point increase in computing power",
      n2_title: "Intermediate Node",
      n2_b1: "DAO governance voting rights",
      n2_b2: "Intermediate identity in eco-chain gaming",
      n2_b3: "20% transaction fee dividend",
      n2_b4: "Gain a 500-point increase in computing power",
      n3_title: "Advanced Node",
      n3_b1: "DAO governance voting rights",
      n3_b2: "Senior status in eco-chain gaming",
      n3_b3: "30% transaction fee dividend",
      n3_b4: "Gain a 1200-point increase in computing power",
      n4_title: "Genesis Node",
      n4_b1: "DAO governance voting rights",
      n4_b2: "Genesis status in eco-chain gaming",
      n4_b3: "50% transaction fee dividend",
      n4_b4: "Gain a 2400-point increase in computing power",
      r1_title: "Common Node Reward",
      r1_req: "Team size of 100",
      r1_desc: "Receive 1 'Common Node' automatically",
      r2_title: "Intermediate Node Reward",
      r2_req: "Team size of 500",
      r2_desc: "Receive 1 'Intermediate Node' automatically",
      r3_title: "Advanced Node Reward",
      r3_req: "Team size of 1,200",
      r3_desc: "Receive 1 'Advanced Node' automatically",
      r4_title: "Genesis Node Reward",
      r4_req: "Team size of 2,400",
      r4_desc: "Receive 1 'Genesis Node' automatically"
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

// --- (占位符) ---
// (我们让其他 5 种语言暂时也显示英文)
translations['zh-TW'] = translations['en'];
translations['ko'] = translations['en'];
translations['ja'] = translations['en'];
translations['fr'] = translations['en'];
translations['de'] = translations['en'];


// --- (这是我们导出的“钩子”) ---
// t('key.subkey')
// t('key.subkey', { fee: 0.01 })
export const getTranslations = (lang) => {
  const langKey = lang.startsWith('zh') ? 'zh-CN' : 'en'; // 简化：只支持中/英
  
  // (我们返回一个函数，而不是对象)
  return (key, values) => {
    let str = translations[langKey];
    try {
      key.split('.').forEach(k => {
        str = str[k];
      });
      if (values) {
        return interpolate(str, values);
      }
      return str;
    } catch (e) {
      // 如果翻译key找不到，就返回key本身，方便调试
      return key;
    }
  };
};

// (这个是老的，我们可以不用了)
// export default translations;