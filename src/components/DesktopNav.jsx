// src/components/DesktopNav.jsx
import { NavLink } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context'; 
import { getTranslations } from '../translations'; 

export default function DesktopNav() {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 

  const navLinkStyle = ({ isActive }) =>
    `py-2 px-3 transition-colors ${
      isActive
        ? 'text-cyan-400 border-b-2 border-cyan-400' 
        : 'text-white hover:text-cyan-400'
    }`;
  
  return (
    <nav className="hidden md:flex justify-center items-center my-6">
      <div className="flex gap-8 font-medium">
        <NavLink to="/" className={navLinkStyle}>
          {t('nav.mining')}
        </NavLink>
        <NavLink to="/swap" className={navLinkStyle}>
          {t('nav.swap')}
        </NavLink>
        <NavLink to="/nodes" className={navLinkStyle}>
          {t('nav.nodes')}
        </NavLink>
        <NavLink to="/whitepaper" className={navLinkStyle}>
          {t('nav.whitepaper')}
        </NavLink>
      </div>
    </nav>
  );
}