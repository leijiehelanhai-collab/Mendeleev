// src/components/DesktopNav.jsx
import { NavLink } from 'react-router-dom';
// 1. 移除了 useTranslation

export default function DesktopNav() {
  // 2. 移除了 const { t }

  const navLinkStyle = ({ isActive }) =>
    `py-2 px-3 transition-colors ${
      isActive
        ? 'text-cyan-400 border-b-2 border-cyan-400' 
        : 'text-white hover:text-cyan-400'
    }`;
  
  return (
    <nav className="hidden md:flex justify-center items-center my-6">
      <div className="flex gap-8 font-medium">
        {/* 3. 恢复硬编码的中文 */}
        <NavLink to="/" className={navLinkStyle}>
          挖矿
        </NavLink>
        <NavLink to="/swap" className={navLinkStyle}>
          交换
        </NavLink>
        <NavLink to="/whitepaper" className={navLinkStyle}>
          白皮书
        </NavLink>
      </div>
    </nav>
  );
}