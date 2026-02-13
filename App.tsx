
import React, { useState } from 'react';
import Layout from './components/Layout';
import HistoryModule from './components/HistoryModule';
import GeographyModule from './components/GeographyModule';
import QuizModule from './components/QuizModule';
import GamesModule from './components/GamesModule';
import { AppSection } from './types';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);

  const renderContent = () => {
    switch (activeSection) {
      case AppSection.HOME:
        return <HomeDashboard onNavigate={setActiveSection} />;
      case AppSection.HISTORY:
        return <HistoryModule />;
      case AppSection.GEOGRAPHY:
        return <GeographyModule />;
      case AppSection.QUIZ:
        return <QuizModule />;
      case AppSection.GAMES:
        return <GamesModule />;
      default:
        return <HomeDashboard onNavigate={setActiveSection} />;
    }
  };

  return (
    <Layout activeSection={activeSection} onNavigate={setActiveSection}>
      {renderContent()}
    </Layout>
  );
};

const HomeDashboard = ({ onNavigate }: { onNavigate: (s: AppSection) => void }) => {
  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Hero Section */}
      <div className="relative rounded-[40px] overflow-hidden bg-deep-blue text-white p-10 md:p-20 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative z-10 max-w-2xl text-center md:text-right mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            مستقبلك يبدأ بفهم <span className="text-gold">تاريخك وعالمك</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            مرحباً بك في المنصة التعليمية للدراسات الاجتماعية، المصممة خصيصاً لطلاب الصف الثاني الإعدادي لمساعدتهم في التفوق والنجاح.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button 
              onClick={() => onNavigate(AppSection.GEOGRAPHY)}
              className="bg-gold text-deep-blue px-8 py-4 rounded-2xl font-black text-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              ابدأ الرحلة التعليمية
            </button>
            <button 
              onClick={() => onNavigate(AppSection.QUIZ)}
              className="bg-white/10 border border-white/20 backdrop-blur-md px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              اختبر معلوماتك
            </button>
          </div>
        </div>
      </div>

      {/* Stats / Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <DashboardCard 
          icon={<ICONS.Globe className="w-10 h-10" />}
          title="عالم الجغرافيا"
          stats="وحدتان دراسيتان"
          desc="استكشاف آسيا وأوروبا اقتصادياً وسكانياً"
          color="bg-blue-600"
          onClick={() => onNavigate(AppSection.GEOGRAPHY)}
        />
        <DashboardCard 
          icon={<ICONS.History className="w-10 h-10" />}
          title="عبق التاريخ"
          stats="5 دول مستقلة"
          desc="رحلة من الدولة الطولونية وحتى المماليك"
          color="bg-amber-600"
          onClick={() => onNavigate(AppSection.HISTORY)}
        />
        <DashboardCard 
          icon={<div className="text-4xl">🎮</div>}
          title="تعلم باللعب"
          stats="ألعاب تفاعلية"
          desc="ثبّت معلوماتك بأسلوب ترفيهي حديث"
          color="bg-emerald-600"
          onClick={() => onNavigate(AppSection.GAMES)}
        />
      </div>

      {/* Curriculum Summary */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-2 h-10 bg-gold rounded-full"></div>
          <h3 className="text-3xl font-bold text-deep-blue">خارطة المنهج الدراسي</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CurriculumBadge title="المعارف" icon="📚" items={["النمو السكاني", "النشاط الاقتصادي", "الدول المستقلة"]} />
          <CurriculumBadge title="المفاهيم" icon="💡" items={["الكثافة السكانية", "التكامل الاقتصادي", "السيادة الوطنية"]} />
          <CurriculumBadge title="المهارات" icon="🎯" items={["تحليل الخرائط", "قراءة الخطوط الزمنية", "التفكير الناقد"]} />
          <CurriculumBadge title="القيم" icon="❤️" items={["حب الوطن", "التعاون الدولي", "الاعتزاز بالحضارة"]} />
        </div>
      </div>
    </div>
  );
};

const DashboardCard = ({ icon, title, stats, desc, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 text-right flex flex-col items-start group hover:-translate-y-2"
  >
    <div className={`${color} text-white p-4 rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <p className="text-slate-400 text-sm font-bold mb-1">{stats}</p>
    <h4 className="text-2xl font-black text-deep-blue mb-3">{title}</h4>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </button>
);

const CurriculumBadge = ({ title, icon, items }: any) => (
  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
    <div className="flex items-center gap-2 mb-4">
      <span className="text-2xl">{icon}</span>
      <h5 className="font-black text-deep-blue">{title}</h5>
    </div>
    <ul className="space-y-2">
      {items.map((item: string, idx: number) => (
        <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default App;
