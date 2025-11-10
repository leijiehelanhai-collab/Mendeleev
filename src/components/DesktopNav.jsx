// src/components/DesktopNav.jsx
import { NavLink } from 'react-router-dom';

export default function DesktopNav() {
  const navLinkStyle = ({ isActive }) =>
    `py-2 px-3 transition-colors ${
      isActive
        ? 'text-cyan-400 border-b-2 border-cyan-400' 
        : 'text-white hover:text-cyan-400'
    }`;
  
  return (
    <nav className="hidden md:flex justify-center items-center my-6">
      {/* (新) 增加一个链接, 总共 4 个 */}
      <div className="flex gap-8 font-medium">
        <NavLink to="/" className={navLinkStyle}>
          挖矿
        </NavLink>
        <NavLink to="/swap" className={navLinkStyle}>
          交换
        </NavLink>
        {/* --- (这是修复) --- */}
        <NavLink to="/nodes" className={navLinkStyle}>
          节点
        </NavLink>
        <NavLink to="/whitepaper" className={navLinkStyle}>
          白皮书
        </NavLink>
      </div>
    </nav>
  );
}