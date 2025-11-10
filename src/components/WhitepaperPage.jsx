// src/components/WhitepaperPage.jsx
// (已恢复为 100% 中文版)

import { FaFilePdf } from 'react-icons/fa';
// 1. (已修复) 移除了 "react-i18next" 的导入

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10";

export default function WhitepaperPage() {
  // 2. (已修复) 移除了 const { t }

  return (
    // 3. (已修复) 恢复硬编码的中文
    <div className={`max-w-4xl mx-auto p-8 ${glassCardStyle}`}>
      
      <h2 className="text-3xl font-bold text-cyan-400 mb-6 border-b border-cyan-500/30 pb-4">
        项目白皮书
      </h2>

      <div className="text-center mb-8">
        <button className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2 mx-auto">
          <FaFilePdf />
          下载 PDF 版本
        </button>
      </div>
      
      <div className="prose prose-invert max-w-none"> 
        
        <h3 className="text-cyan-400">一、企业及项目概况</h3>
        <p className="text-gray-300">
          (请在这里替换成你自己的白皮书文字)...
        </p>

        <h4 className="text-cyan-400">(一) 发起企业</h4>
        <p className="text-gray-300">
          (请替换文字)...
        </p>

        <h4 className="text-cyan-400">(二) 项目定位</h4>
        <p className="text-gray-300">
          (请替换文字)...
        </p>
        
        <div className={`p-4 rounded-lg bg-slate-900/70 border border-cyan-500/50 ${glassCardStyle}`}>
          <h5 className="font-bold">核心优势:</h5>
          <ul className="text-gray-300">
            <li>全球顶级合规作支持</li>
            <li>香港-KBJ协会合规背书</li>
            <li>(更多优势...)</li>
          </ul>
        </div>

        <h4 className="text-cyan-400">(三) 融资进展</h4>
        <p className="text-gray-300">
          (请替换文字)...
        </p>
      </div>

    </div>
  );
}