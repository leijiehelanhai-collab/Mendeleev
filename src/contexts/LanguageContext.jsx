// src/contexts/LanguageContext.jsx
// 这是我们“自制”的、超轻量级的 i18n 系统

import { createContext, useState, useContext } from 'react';
import { translations } from '../translations'; // 1. 导入我们的“字典”

// 1. 创建 Context
const LanguageContext = createContext(null);

// 2. 创建 Provider (提供“公文包”的组件)
export const LanguageProvider = ({ children }) => {
  // 默认语言为 'zh' (中文)
  const [language, setLanguage] = useState('zh'); 

  // 切换语言的函数
  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'zh' ? 'en' : 'zh'));
  };

  // "公文包"里装的东西
  const value = {
    language,
    toggleLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// 3. (关键) 创建我们的“翻译钩子” (t)
export const useTranslations = () => {
  const { language } = useContext(LanguageContext);
  
  // (注意: 这种简单的实现不支持变量 {{fee}}，我们将在组件中硬编码)
  return translations[language]; 
};

// 4. (关键) 创建我们的“切换器钩子” (用于按钮)
export const useLanguageToggle = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguageToggle 必须在 LanguageProvider 内部使用");
  }
  return context;
};