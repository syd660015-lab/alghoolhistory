
import React from 'react';
import { CREDITS, COLORS, ICONS } from '../constants';
import { AppSection } from '../types';

// Fix: Marked children as optional to resolve TypeScript "missing property" errors when component is used in JSX
const NavItem = ({ children, active, onClick }: { children?: React.ReactNode, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`font-semibold transition-colors duration-200 hover:text-gold ${active ? 'text-gold border-b-2 border-gold pb-1' : 'text-white'}`}
  >
    {children}
  </button>
);

const MobileNavItem = ({ icon, active, onClick, label }: { icon: React.ReactNode, active: boolean, onClick: () => void, label: string }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-1">
    <div className={`p-1 rounded-full ${active ? 'bg-gold text-deep-blue' : 'text-slate-500'}`}>
      {icon}
    </div>
    <span className={`text-[10px] ${active ? 'text-deep-blue font-bold' : 'text-slate-500'}`}>{label}</span>
  </button>
);

interface LayoutProps {
  children: React.ReactNode;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-deep-blue text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gold p-2 rounded-lg">
              <ICONS.Globe className="w-8 h-8 text-deep-blue" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold">مصر وعلاقتها بآسيا وأوروبا</h1>
              <p className="text-xs text-gold font-medium">الصف الثاني الإعدادي - الترم الثاني</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavItem active={activeSection === AppSection.HOME} onClick={() => onNavigate(AppSection.HOME)}>الرئيسية</NavItem>
            <NavItem active={activeSection === AppSection.GEOGRAPHY} onClick={() => onNavigate(AppSection.GEOGRAPHY)}>الجغرافيا</NavItem>
            <NavItem active={activeSection === AppSection.HISTORY} onClick={() => onNavigate(AppSection.HISTORY)}>التاريخ</NavItem>
            <NavItem active={activeSection === AppSection.QUIZ} onClick={() => onNavigate(AppSection.QUIZ)}>اختبارات</NavItem>
            <NavItem active={activeSection === AppSection.GAMES} onClick={() => onNavigate(AppSection.GAMES)}>ألعاب</NavItem>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50">
         <MobileNavItem icon={<ICONS.Globe className="w-6 h-6"/>} active={activeSection === AppSection.GEOGRAPHY} onClick={() => onNavigate(AppSection.GEOGRAPHY)} label="جغرافيا" />
         <MobileNavItem icon={<ICONS.History className="w-6 h-6"/>} active={activeSection === AppSection.HISTORY} onClick={() => onNavigate(AppSection.HISTORY)} label="تاريخ" />
         <MobileNavItem icon={<div className="w-6 h-6 flex items-center justify-center font-bold">🏠</div>} active={activeSection === AppSection.HOME} onClick={() => onNavigate(AppSection.HOME)} label="الرئيسية" />
         <MobileNavItem icon={<div className="w-6 h-6 flex items-center justify-center font-bold">📝</div>} active={activeSection === AppSection.QUIZ} onClick={() => onNavigate(AppSection.QUIZ)} label="اختبار" />
         <MobileNavItem icon={<div className="w-6 h-6 flex items-center justify-center font-bold">🎮</div>} active={activeSection === AppSection.GAMES} onClick={() => onNavigate(AppSection.GAMES)} label="ألعاب" />
      </nav>

      {/* Footer */}
      <footer className="bg-slate-100 py-8 border-t border-slate-200 mb-16 md:mb-0">
        <div className="container mx-auto px-4 text-center">
          <p className="text-deep-blue font-semibold mb-2">{CREDITS}</p>
          <p className="text-slate-500 text-sm">جميع الحقوق محفوظة &copy; {new Date().getFullYear()}</p>
          <div className="mt-4 flex justify-center gap-4">
            <span className="inline-block w-8 h-1 bg-gold rounded-full"></span>
            <span className="inline-block w-8 h-1 bg-deep-blue rounded-full"></span>
            <span className="inline-block w-8 h-1 bg-gold rounded-full"></span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;