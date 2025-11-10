// src/components/WhitepaperPage.jsx
import { FaFilePdf } from 'react-icons/fa';
import { useWeb3 } from '../contexts/Web3Context'; 
import { getTranslations } from '../translations'; 

const glassCardStyle = "bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl shadow-cyan-500/10";

export default function WhitepaperPage() {
  const { lang } = useWeb3(); 
  const t = getTranslations(lang); 

  return (
    <div className={`max-w-4xl mx-auto p-8 ${glassCardStyle}`}>
      <h2 className="text-3xl font-bold text-cyan-400 mb-6 border-b border-cyan-500/30 pb-4">
        {t('whitepaper.title')}
      </h2>
      <div className="text-center mb-8">
        <button className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2 mx-auto">
          <FaFilePdf />
          {t('whitepaper.download')}
        </button>
      </div>
      
      <div className="prose prose-invert max-w-none"> 
        <h3 className="text-cyan-400">{t('whitepaper.section1_title')}</h3>
        <p className="text-gray-300">{t('whitepaper.section1_p1')}</p>
        <h4 className="text-cyan-400">{t('whitepaper.section1_s1_title')}</h4>
        <p className="text-gray-300">{t('whitepaper.section1_s1_p1')}</p>
        <h4 className="text-cyan-400">{t('whitepaper.section1_s2_title')}</h4>
        <p className="text-gray-300">{t('whitepaper.section1_s2_p1')}</p>
        <div className={`p-4 rounded-lg bg-slate-900/70 border border-cyan-500/50 ${glassCardStyle}`}>
          <h5 className="font-bold">{t('whitepaper.box_title')}</h5>
          <ul className="text-gray-300">
            <li>{t('whitepaper.box_li1')}</li>
            <li>{t('whitepaper.box_li2')}</li>
            <li>{t('whitepaper.box_li3')}</li>
          </ul>
        </div>
        <h4 className="text-cyan-400">{t('whitepaper.section1_s3_title')}</h4>
        <p className="text-gray-300">{t('whitepaper.section1_s3_p1')}</p>
      </div>
    </div>
  );
}