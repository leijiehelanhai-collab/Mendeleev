// src/components/MobileBottomNav.jsx
import { NavLink } from 'react-router-dom';
import { FaHammer, FaExchangeAlt, FaFileAlt } from 'react-icons/fa';
// 1. 移除了 useTranslation

const MobileNavLink = ({ to, icon: Icon, children }) => {
  const linkStyle = ({ isActive }) =>
    `flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors ${
      isActive
        ? 'text-cyan-400' 
        : 'text-gray-400 hover:text-white'
    }`;
  
  return (
    <NavLink to={to} className={linkStyle}>
      <Icon className="text-2xl" />
      <span className="text-xs mt-1">{children}</span>
    </NavLink>
  );
};


export default function MobileBottomNav() {
  // 2. 移除了 const { t }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 p-2 z-50 bg-slate-900/80 backdrop-blur-md border-t border-cyan-500/30">
      <div className="flex justify-around items-center h-full">
        {/* 3. 恢复硬编码的中文 */}
        <MobileNavLink to="/" icon={FaHammer}>
          挖矿
        </MobileNavLink>
        <MobileNavLink to="/swap" icon={FaExchangeAlt}>
          交换
        </MobileNavLink>
        <MobileNavLink to="/whitepaper" icon={FaFileAlt}>
          文档
        </MobileNavLink>
      </div>
    </nav>
  );
}