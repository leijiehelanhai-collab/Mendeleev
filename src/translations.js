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
  },

  // --- German ---
  'de': {
    header: {
      connectWallet: "Wallet verbinden",
      disconnect: "Zum Trennen klicken",
      network: "BNB Testnetz",
      lang: "Sprache"
    },
    nav: {
      mining: "Mining",
      swap: "Tausch",
      nodes: "Knoten",
      whitepaper: "Whitepaper",
      docs: "Doku"
    },
    prompt: {
      welcome: "Willkommen bei MMT Mining",
      connect: "Bitte verbinde deine Wallet, um zu starten."
    },
    loading: { checking: "Wallet verbinden & Status prüfen..." },
    dashboard: {
      global_miners: "Gesamt Miner",
      global_power: "Gesamt Hashrate",
      global_supply: "MMT Gesamtangebot",
      mining_fee: "Mining Gebühr",
      my_mining: "Mein Mining",
      pending_rewards: "Ausstehende Belohnungen",
      claim_button: "Alles abholen",
      claiming: "Abholen...",
      my_data: "Meine Daten",
      my_power: "Meine Hashrate:",
      l1_referrals: "L1 Empfehlungen:",
      l2_referrals: "L2 Empfehlungen:",
      people_unit: "Personen",
      my_referral_link_sm: "Mein Empfehlungslink",
      copy: "Kopieren",
      loading: "DApp Daten laden...",
      alert: {
        claim_success: "Erfolgreich abgeholt!",
        claim_fail: "Abholen fehlgeschlagen.",
        copy_success: "Link in die Zwischenablage kopiert!",
        connect_wallet_claim: "Bitte Wallet verbinden, um abzuholen!",
        connect_wallet_referral: "Bitte zuerst Wallet verbinden",
        fetch_team_fail: "Teamdaten konnten nicht geladen werden"
      },
      rules: {
        title: "Mining Regeln",
        li1: "Jeder Nutzer verdient linear und kann jederzeit abholen.",
        li2: "Für die Aktivierung sind 0.01 tBNB nötig.",
        li3: "Empfehlungsbonus: 0.004 tBNB + 1 Power (L1); 0.002 tBNB (L2).",
        li4: "Boni werden automatisch vom Vertrag ausgezahlt.",
        li5: "Derzeit nur BNB Testnetz unterstützt."
      }
    },
    nodes: {
      title_buy: "Knoten kaufen",
      title_reward: "Team-Belohnungen",
      buy_button: "Knoten kaufen (bald)",
      connect_wallet_button: "Bitte Wallet verbinden",
      team_button: "Mein Team ansehen",
      team_modal_title: "Teamübersicht",
      team_loading: "Laden...",
      team_l1: "Direkte Empfehlungen (L1):",
      team_l2: "Indirekte Empfehlungen (L2):",
      team_total: "Gesamtteam (L1+L2):",
      n1_title: "Gewöhnlicher Knoten",
      n1_b1: "DAO-Governance-Stimmrecht",
      n1_b2: "Junior-Status im Öko-Gaming",
      n1_b3: "10% Transaktionsgebühr-Dividende",
      n1_b4: "Sofort +100 Rechenleistung",
      n2_title: "Mittlerer Knoten",
      n2_b1: "DAO-Governance-Stimmrecht",
      n2_b2: "Mittlerer Status im Öko-Gaming",
      n2_b3: "20% Transaktionsgebühr-Dividende",
      n2_b4: "+500 Rechenleistung",
      n3_title: "Fortgeschrittener Knoten",
      n3_b1: "DAO-Governance-Stimmrecht",
      n3_b2: "Senior-Status im Öko-Gaming",
      n3_b3: "30% Transaktionsgebühr-Dividende",
      n3_b4: "+1200 Rechenleistung",
      n4_title: "Genesis-Knoten",
      n4_b1: "DAO-Governance-Stimmrecht",
      n4_b2: "Genesis-Status im Öko-Gaming",
      n4_b3: "50% Transaktionsgebühr-Dividende",
      n4_b4: "+2400 Rechenleistung",
      r1_title: "Belohnung: Gewöhnlicher Knoten",
      r1_req: "Teamgröße 100",
      r1_desc: "Automatisch 1 gewöhnlicher Knoten",
      r2_title: "Belohnung: Mittlerer Knoten",
      r2_req: "Teamgröße 500",
      r2_desc: "Automatisch 1 mittlerer Knoten",
      r3_title: "Belohnung: Fortgeschrittener Knoten",
      r3_req: "Teamgröße 1200",
      r3_desc: "Automatisch 1 fortgeschrittener Knoten",
      r4_title: "Belohnung: Genesis-Knoten",
      r4_req: "Teamgröße 2400",
      r4_desc: "Automatisch 1 Genesis-Knoten"
    },
    swap: {
      title: "Token-Tausch",
      status: "Bald verfügbar",
      desc: "Wir entwickeln einen leistungsstarken Token-Tausch mit sicherem, schnellem und kostengünstigem Erlebnis.",
      feature1_title: "Token-Tausch",
      feature1_desc: "Schnelle Swaps zwischen vielen Tokens",
      feature2_title: "Geringe Slippage",
      feature2_desc: "Smart Routing für beste Kurse",
      feature3_title: "Limit-Orders",
      feature3_desc: "Zielpreis festlegen und automatisch ausführen",
      button: "Benachrichtigen, wenn live"
    },
    whitepaper: {
      title: "Projekt-Whitepaper",
      download: "PDF herunterladen",
      section1_title: "1. Unternehmen & Projektüberblick",
      section1_p1: "(Bitte eigenen Whitepaper-Text einfügen)...",
      section1_s1_title: "(A) Initiierendes Unternehmen",
      section1_s1_p1: "(Text ersetzen)...",
      section1_s2_title: "(B) Projektpositionierung",
      section1_s2_p1: "(Text ersetzen)...",
      box_title: "Kernvorteile:",
      box_li1: "Erstklassige globale Compliance-Unterstützung",
      box_li2: "Unterstützt von HK-KBJ Association",
      box_li3: "(Weitere Vorteile...)",
      section1_s3_title: "(C) Finanzierungsfortschritt",
      section1_s3_p1: "(Text ersetzen)..."
    }
  },

  // --- Spanish ---
  'es': {
    header: {
      connectWallet: "Conectar Wallet",
      disconnect: "Click para desconectar",
      network: "BNB Testnet",
      lang: "Idioma"
    },
    nav: {
      mining: "Minería",
      swap: "Intercambio",
      nodes: "Nodos",
      whitepaper: "Whitepaper",
      docs: "Docs"
    },
    prompt: {
      welcome: "Bienvenido a MMT Mining",
      connect: "Conecta tu wallet para empezar."
    },
    loading: { checking: "Conectando wallet y verificando estado..." },
    dashboard: {
      global_miners: "Mineros Totales",
      global_power: "Poder de Minería Total",
      global_supply: "Suministro Total de MMT",
      mining_fee: "Tarifa de Minería",
      my_mining: "Mi Minería",
      pending_rewards: "Recompensas Pendientes",
      claim_button: "Reclamar Todo",
      claiming: "Reclamando...",
      my_data: "Mis Datos",
      my_power: "Mi Poder:",
      l1_referrals: "Referidos L1:",
      l2_referrals: "Referidos L2:",
      people_unit: "Personas",
      my_referral_link_sm: "Mi Enlace de Referido",
      copy: "Copiar",
      loading: "Cargando datos de la DApp...",
      alert: {
        claim_success: "¡Reclamado con éxito!",
        claim_fail: "La reclamación falló.",
        copy_success: "¡Enlace copiado al portapapeles!",
        connect_wallet_claim: "¡Conecta la wallet para reclamar!",
        connect_wallet_referral: "Conecta la wallet primero",
        fetch_team_fail: "Error al obtener datos del equipo"
      },
      rules: {
        title: "Reglas de Minería",
        li1: "Cada usuario gana linealmente y puede reclamar en cualquier momento.",
        li2: "Se requieren 0.01 tBNB para activar.",
        li3: "Bonos: 0.004 tBNB + 1 Poder (L1); 0.002 tBNB (L2).",
        li4: "Los bonos se ejecutan automáticamente.",
        li5: "Actualmente solo BNB Testnet."
      }
    },
    nodes: {
      title_buy: "Compra de Nodos",
      title_reward: "Recompensas de Equipo",
      buy_button: "Comprar Nodo (pronto)",
      connect_wallet_button: "Conecta la wallet",
      team_button: "Ver mi equipo",
      team_modal_title: "Resumen del equipo",
      team_loading: "Cargando...",
      team_l1: "Referidos Directos (L1):",
      team_l2: "Referidos Indirectos (L2):",
      team_total: "Equipo Total (L1+L2):",
      n1_title: "Nodo Común",
      n1_b1: "Derechos de voto de gobernanza DAO",
      n1_b2: "Estatus junior en juegos del ecosistema",
      n1_b3: "Dividendos del 10% de comisiones",
      n1_b4: "+100 de poder de cómputo",
      n2_title: "Nodo Intermedio",
      n2_b1: "Derechos de voto de gobernanza DAO",
      n2_b2: "Estatus intermedio en juegos",
      n2_b3: "Dividendos del 20% de comisiones",
      n2_b4: "+500 de poder de cómputo",
      n3_title: "Nodo Avanzado",
      n3_b1: "Derechos de voto de gobernanza DAO",
      n3_b2: "Estatus senior en juegos",
      n3_b3: "Dividendos del 30% de comisiones",
      n3_b4: "+1200 de poder de cómputo",
      n4_title: "Nodo Génesis",
      n4_b1: "Derechos de voto de gobernanza DAO",
      n4_b2: "Estatus génesis en juegos",
      n4_b3: "Dividendos del 50% de comisiones",
      n4_b4: "+2400 de poder de cómputo",
      r1_title: "Recompensa: Nodo Común",
      r1_req: "Equipo de 100",
      r1_desc: "Se recibe 1 Nodo Común automáticamente",
      r2_title: "Recompensa: Nodo Intermedio",
      r2_req: "Equipo de 500",
      r2_desc: "Se recibe 1 Nodo Intermedio automáticamente",
      r3_title: "Recompensa: Nodo Avanzado",
      r3_req: "Equipo de 1200",
      r3_desc: "Se recibe 1 Nodo Avanzado automáticamente",
      r4_title: "Recompensa: Nodo Génesis",
      r4_req: "Equipo de 2400",
      r4_desc: "Se recibe 1 Nodo Génesis automáticamente"
    },
    swap: {
      title: "Intercambio de Tokens",
      status: "Próximamente",
      desc: "Estamos desarrollando un intercambio potente y seguro, rápido y de bajo costo.",
      feature1_title: "Intercambio de Tokens",
      feature1_desc: "Soporte para intercambios rápidos entre múltiples tokens",
      feature2_title: "Baja Deslizamiento",
      feature2_desc: "Enrutamiento inteligente para el mejor precio",
      feature3_title: "Órdenes Limitadas",
      feature3_desc: "Configura precio objetivo para ejecución automática",
      button: "Notifícame cuando esté disponible"
    },
    whitepaper: {
      title: "Whitepaper del Proyecto",
      download: "Descargar PDF",
      section1_title: "1. Visión General del Proyecto",
      section1_p1: "(Reemplaza con tu texto del whitepaper)...",
      section1_s1_title: "(A) Empresa Patrocinadora",
      section1_s1_p1: "(Reemplazar texto)...",
      section1_s2_title: "(B) Posicionamiento del Proyecto",
      section1_s2_p1: "(Reemplazar texto)...",
      box_title: "Ventajas Clave:",
      box_li1: "Soporte de cumplimiento global de primer nivel",
      box_li2: "Respaldado por HK-KBJ Association",
      box_li3: "(Más ventajas...)",
      section1_s3_title: "(C) Progreso de Financiamiento",
      section1_s3_p1: "(Reemplazar texto)..."
    }
  },

  // --- Japanese ---
  'ja': {
    header: {
      connectWallet: "ウォレット接続",
      disconnect: "クリックで切断",
      network: "BNB テストネット",
      lang: "言語"
    },
    nav: {
      mining: "マイニング",
      swap: "スワップ",
      nodes: "ノード",
      whitepaper: "ホワイトペーパー",
      docs: "ドキュメント"
    },
    prompt: {
      welcome: "MMT マイニングへようこそ",
      connect: "開始するにはウォレットを接続してください。"
    },
    loading: { checking: "ウォレット接続中・状態確認中..." },
    dashboard: {
      global_miners: "総マイナー数",
      global_power: "総ハッシュパワー",
      global_supply: "MMT 総供給量",
      mining_fee: "マイニング手数料",
      my_mining: "マイマイニング",
      pending_rewards: "未受取報酬",
      claim_button: "全て受取",
      claiming: "受取中...",
      my_data: "マイデータ",
      my_power: "マイパワー:",
      l1_referrals: "L1 紹介:",
      l2_referrals: "L2 紹介:",
      people_unit: "人",
      my_referral_link_sm: "紹介リンク",
      copy: "コピー",
      loading: "DApp データを読み込み中...",
      alert: {
        claim_success: "受取に成功しました！",
        claim_fail: "受取に失敗しました。",
        copy_success: "リンクをコピーしました！",
        connect_wallet_claim: "受取にはウォレット接続が必要です！",
        connect_wallet_referral: "まずウォレットを接続してください",
        fetch_team_fail: "チームデータの取得に失敗しました"
      },
      rules: {
        title: "マイニングルール",
        li1: "いつでも線形に報酬を受け取れます。",
        li2: "アクティベートには 0.01 tBNB が必要です。",
        li3: "紹介ボーナス: L1 は 0.004 tBNB + 1 パワー、L2 は 0.002 tBNB。",
        li4: "ボーナスは自動実行され即時着金。",
        li5: "現在は BNB テストネットのみ対応。"
      }
    },
    nodes: {
      title_buy: "ノード購入",
      title_reward: "チーム報酬",
      buy_button: "ノード購入（近日）",
      connect_wallet_button: "ウォレットを接続",
      team_button: "マイチームを見る",
      team_modal_title: "チーム概要",
      team_loading: "読み込み中...",
      team_l1: "直接紹介 (L1):",
      team_l2: "間接紹介 (L2):",
      team_total: "総チーム (L1+L2):",
      n1_title: "一般ノード",
      n1_b1: "DAO ガバナンス投票権",
      n1_b2: "エコチェーンゲームのジュニアステータス",
      n1_b3: "手数料の10%配当",
      n1_b4: "+100 パワー",
      n2_title: "中級ノード",
      n2_b1: "DAO ガバナンス投票権",
      n2_b2: "エコチェーンゲームの中級ステータス",
      n2_b3: "手数料の20%配当",
      n2_b4: "+500 パワー",
      n3_title: "上級ノード",
      n3_b1: "DAO ガバナンス投票権",
      n3_b2: "エコチェーンゲームの上級ステータス",
      n3_b3: "手数料の30%配当",
      n3_b4: "+1200 パワー",
      n4_title: "ジェネシスノード",
      n4_b1: "DAO ガバナンス投票権",
      n4_b2: "エコチェーンゲームのジェネシスステータス",
      n4_b3: "手数料の50%配当",
      n4_b4: "+2400 パワー",
      r1_title: "報酬: 一般ノード",
      r1_req: "チーム 100 人",
      r1_desc: "一般ノードを1つ自動付与",
      r2_title: "報酬: 中級ノード",
      r2_req: "チーム 500 人",
      r2_desc: "中級ノードを1つ自動付与",
      r3_title: "報酬: 上級ノード",
      r3_req: "チーム 1200 人",
      r3_desc: "上級ノードを1つ自動付与",
      r4_title: "報酬: ジェネシスノード",
      r4_req: "チーム 2400 人",
      r4_desc: "ジェネシスノードを1つ自動付与"
    },
    swap: {
      title: "トークンスワップ",
      status: "近日公開",
      desc: "安全・高速・低コストの強力なスワップ機能を開発中です。",
      feature1_title: "トークンスワップ",
      feature1_desc: "複数トークン間の高速スワップに対応",
      feature2_title: "低スリッページ",
      feature2_desc: "最適価格のためのスマートルーティング",
      feature3_title: "指値注文",
      feature3_desc: "目標価格を設定して自動実行",
      button: "公開時に通知"
    },
    whitepaper: {
      title: "プロジェクト・ホワイトペーパー",
      download: "PDF をダウンロード",
      section1_title: "1. 企業・プロジェクト概要",
      section1_p1: "(自分のホワイトペーパー本文に差し替えてください)...",
      section1_s1_title: "(A) 発起企業",
      section1_s1_p1: "(本文差し替え)...",
      section1_s2_title: "(B) プロジェクトの位置付け",
      section1_s2_p1: "(本文差し替え)...",
      box_title: "コア優位性:",
      box_li1: "世界トップレベルのコンプライアンス支援",
      box_li2: "HK-KBJ 協会による後援",
      box_li3: "(その他の優位性...)",
      section1_s3_title: "(C) 資金調達の進捗",
      section1_s3_p1: "(本文差し替え)..."
    }
  },

  // --- Korean ---
  'ko': {
    header: {
      connectWallet: "지갑 연결",
      disconnect: "클릭하여 연결 해제",
      network: "BNB 테스트넷",
      lang: "언어"
    },
    nav: {
      mining: "마이닝",
      swap: "스왑",
      nodes: "노드",
      whitepaper: "백서",
      docs: "문서"
    },
    prompt: {
      welcome: "MMT 마이닝에 오신 것을 환영합니다",
      connect: "시작하려면 지갑을 연결하세요."
    },
    loading: { checking: "지갑 연결 및 상태 확인 중..." },
    dashboard: {
      global_miners: "전체 마이너 수",
      global_power: "총 해시 파워",
      global_supply: "MMT 총 공급량",
      mining_fee: "마이닝 수수료",
      my_mining: "내 마이닝",
      pending_rewards: "대기중 보상",
      claim_button: "모두 받기",
      claiming: "받는 중...",
      my_data: "내 데이터",
      my_power: "내 파워:",
      l1_referrals: "L1 추천:",
      l2_referrals: "L2 추천:",
      people_unit: "명",
      my_referral_link_sm: "내 추천 링크",
      copy: "복사",
      loading: "DApp 데이터를 불러오는 중...",
      alert: {
        claim_success: "성공적으로 받았습니다!",
        claim_fail: "받기에 실패했습니다.",
        copy_success: "링크가 복사되었습니다!",
        connect_wallet_claim: "보상을 받으려면 지갑을 연결하세요!",
        connect_wallet_referral: "먼저 지갑을 연결하세요",
        fetch_team_fail: "팀 데이터 가져오기 실패"
      },
      rules: {
        title: "마이닝 규칙",
        li1: "사용자는 선형으로 보상을 얻고 언제든 수령할 수 있습니다.",
        li2: "활성화에는 0.01 tBNB가 필요합니다.",
        li3: "추천 보너스: L1 0.004 tBNB + 1 파워; L2 0.002 tBNB.",
        li4: "보너스는 컨트랙트에 의해 자동 지급됩니다.",
        li5: "현재는 BNB 테스트넷만 지원합니다."
      }
    },
    nodes: {
      title_buy: "노드 구매",
      title_reward: "팀 보상",
      buy_button: "노드 구매 (곧)",
      connect_wallet_button: "지갑을 연결하세요",
      team_button: "내 팀 보기",
      team_modal_title: "팀 요약",
      team_loading: "불러오는 중...",
      team_l1: "직접 추천 (L1):",
      team_l2: "간접 추천 (L2):",
      team_total: "총 팀 (L1+L2):",
      n1_title: "일반 노드",
      n1_b1: "DAO 거버넌스 투표권",
      n1_b2: "에코체인 게임 주니어 등급",
      n1_b3: "수수료 10% 배당",
      n1_b4: "+100 파워",
      n2_title: "중급 노드",
      n2_b1: "DAO 거버넌스 투표권",
      n2_b2: "에코체인 게임 중급 등급",
      n2_b3: "수수료 20% 배당",
      n2_b4: "+500 파워",
      n3_title: "고급 노드",
      n3_b1: "DAO 거버넌스 투표권",
      n3_b2: "에코체인 게임 고급 등급",
      n3_b3: "수수료 30% 배당",
      n3_b4: "+1200 파워",
      n4_title: "제네시스 노드",
      n4_b1: "DAO 거버넌스 투표권",
      n4_b2: "에코체인 게임 제네시스 등급",
      n4_b3: "수수료 50% 배당",
      n4_b4: "+2400 파워",
      r1_title: "보상: 일반 노드",
      r1_req: "팀 100명",
      r1_desc: "일반 노드 1개 자동 지급",
      r2_title: "보상: 중급 노드",
      r2_req: "팀 500명",
      r2_desc: "중급 노드 1개 자동 지급",
      r3_title: "보상: 고급 노드",
      r3_req: "팀 1200명",
      r3_desc: "고급 노드 1개 자동 지급",
      r4_title: "보상: 제네시스 노드",
      r4_req: "팀 2400명",
      r4_desc: "제네시스 노드 1개 자동 지급"
    },
    swap: {
      title: "토큰 스왑",
      status: "곧 제공",
      desc: "안전하고 빠르며 저비용인 강력한 스왑 기능을 개발 중입니다.",
      feature1_title: "토큰 스왑",
      feature1_desc: "여러 토큰 간 빠른 스왑 지원",
      feature2_title: "낮은 슬리피지",
      feature2_desc: "최적 가격을 위한 스마트 라우팅",
      feature3_title: "지정가 주문",
      feature3_desc: "목표가 설정 후 자동 실행",
      button: "라이브 시 알림 받기"
    },
    whitepaper: {
      title: "프로젝트 백서",
      download: "PDF 다운로드",
      section1_title: "1. 기업 및 프로젝트 개요",
      section1_p1: "(화이트페이퍼 본문으로 교체)...",
      section1_s1_title: "(A) 발기 기업",
      section1_s1_p1: "(본문 교체)...",
      section1_s2_title: "(B) 프로젝트 포지셔닝",
      section1_s2_p1: "(본문 교체)...",
      box_title: "핵심 강점:",
      box_li1: "최상급 글로벌 컴플라이언스 지원",
      box_li2: "HK-KBJ 협회 보증",
      box_li3: "(기타 강점...)",
      section1_s3_title: "(C) 자금 조달 진행",
      section1_s3_p1: "(본문 교체)..."
    }
  }
};


// --- 语言规范化 ---
const normalizeLang = (lang) => {
  const l = (lang || 'en').toLowerCase();
  if (l.startsWith('zh')) return 'zh-CN';
  if (l.startsWith('en')) return 'en';
  if (l.startsWith('de')) return 'de';
  if (l.startsWith('es')) return 'es';
  if (l.startsWith('ja')) return 'ja';
  if (l.startsWith('ko')) return 'ko';
  return translations[l] ? l : 'en';
};


// --- (这是我们导出的“钩子”) ---
// t('key.subkey')
// t('key.subkey', { fee: 0.01 })
export const getTranslations = (lang) => {
  const langKey = normalizeLang(lang);
  return (key, values) => {
    const path = key.split('.');
    const getDeep = (obj, p) => p.reduce((acc, cur) => (acc && acc[cur] !== undefined ? acc[cur] : undefined), obj);
    let str = getDeep(translations[langKey], path);
    if (str === undefined) {
      str = getDeep(translations['en'], path);
    }
    if (typeof str !== 'string') {
      return key;
    }
    return values ? interpolate(str, values) : str;
  };
};


// (这个是老的，我们可以不用了)
// export default translations;