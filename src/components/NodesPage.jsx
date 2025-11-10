// src/components/NodesPage.jsx
// (已修复：使用了正确的 SiTether 图标)

import { useWeb3 } from '../contexts/Web3Context';
// 1. (这是修复) FaTether 不在 'fa' 包里
import { FaCheckCircle } from 'react-icons/fa'; 
// 2. (这是修复) 我们必须从 'si' (Simple Icons) 包里导入 Tether 图标
import { SiTether } from 'react-icons/si'; 

// 1. 我们标准的可复用“玻璃”卡片样式
const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border rounded-lg shadow-xl shadow-cyan-500/10 p-6";

// 2. (新) 可复用的“节点卡片”组件
const NodeCard = ({ title, price, benefits, isFeatured = false }) => {
  const { userAddress, connectWallet } = useWeb3();

  return (
    <div 
      className={`
        ${glassCardStyle} flex flex-col h-full
        ${isFeatured 
          ? 'border-cyan-500 shadow-cyan-500/20' 
          : 'border-slate-700'
        }
      `}
    >
      
      <h3 className={`text-2xl font-bold mb-4 ${isFeatured ? 'text-cyan-400' : 'text-white'}`}>
        {title}
      </h3>
      
      {/* 3. (这是修复) 使用 <SiTether /> 替换 <FaTether /> */}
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
        <button 
          className="w-full font-bold py-3 px-6 rounded-lg transition-colors bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20"
        >
          购买节点 (暂未开放)
        </button>
      ) : (
        <button 
          onClick={connectWallet}
          className="w-full font-bold py-3 px-6 rounded-lg transition-colors bg-slate-700 hover:bg-slate-600 text-white"
        >
          请连接钱包
        </button>
      )}
    </div>
  );
};

// 4. (新) 节点页面的主组件
export default function NodesPage() {
  
  // (节点数据保持不变)
  const nodeData = [
    {
      title: "普通节点",
      price: 100, 
      benefits: [
        "参与DAO治理决策的投票权",
        "获得生态链游的初级身份",
        "10%交易手续费分红",
        "增加100点算力",
      ],
      isFeatured: false
    },
    {
      title: "中级节点",
      price: 500, 
      benefits: [
        "参与DAO治理决策的投票权",
        "获得生态链游的中级身份",
        "20%交易手续费分红",
        "增加500点算力",
      ],
      isFeatured: false
    },
    {
      title: "高级节点",
      price: 1200, 
      benefits: [
        "参与DAO治理决策的投票权",
        "获得生态链游的高级身份",
        "30%交易手续费分红",
        "增加1200点算力",
      ],
      isFeatured: false
    },
    {
      title: "创世节点",
      price: 2400, 
      benefits: [
        "参与DAO治理决策的投票权",
        "获得生态链游的创世身份",
        "50%交易手续费分红",
        "增加2400点算力",
      ],
      isFeatured: true 
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {nodeData.map((node) => (
        <NodeCard
          key={node.title}
          title={node.title}
          price={node.price}
          benefits={node.benefits}
          isFeatured={node.isFeatured}
        />
      ))}
    </div>
  );
}