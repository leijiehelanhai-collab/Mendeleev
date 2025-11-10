// src/components/MobileBottomNav.jsx
import { NavLink } from 'react-router-dom';
import { FaHammer, FaExchangeAlt, FaFileAlt, FaProjectDiagram } from 'react-icons/fa';
import { useWeb3 } from '../contexts/Web3Context'; 
import { getTranslations } from '../translations'; 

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
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 p-2 z-50 bg-slate-900/80 backdrop-blur-md border-t border-cyan-500/30">
      <div className="flex justify-around items-center h-full">
        <MobileNavLink to="/" icon={FaHammer}>
          {t('nav.mining')}
        </MobileNavLink>
        <MobileNavLink to="/swap" icon={FaExchangeAlt}>
          {t('nav.swap')}
        </MobileNavLink>
        <MobileNavLink to="/nodes" icon={FaProjectDiagram}>
          {t('nav.nodes')}
        </MobileNavLink>
        <MobileNavLink to="/whitepaper" icon={FaFileAlt}>
          {t('nav.docs')}
        </MobileNavLink>
      </div>
    </nav>
  );
}