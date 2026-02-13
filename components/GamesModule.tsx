
import React, { useState, useEffect } from 'react';
import { RULERS } from '../constants';

type GameType = 'match' | 'explorer' | 'timeline' | 'duel';

const GamesModule: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const [badges, setBadges] = useState<{ [key in GameType]: boolean }>({
    match: false,
    explorer: false,
    timeline: false,
    duel: false
  });

  const unlockBadge = (game: GameType) => {
    setBadges(prev => ({ ...prev, [game]: true }));
  };

  if (activeGame === 'match') return <RulerMatchGame onBack={() => setActiveGame(null)} onWin={() => unlockBadge('match')} />;
  if (activeGame === 'explorer') return <MapExplorerGame onBack={() => setActiveGame(null)} onWin={() => unlockBadge('explorer')} />;
  if (activeGame === 'timeline') return <HistoricalTimelineSortGame onBack={() => setActiveGame(null)} onWin={() => unlockBadge('timeline')} />;
  if (activeGame === 'duel') return <HistoricalFactDuel onBack={() => setActiveGame(null)} onWin={() => unlockBadge('duel')} />;

  return (
    <div className="space-y-12 py-10 animate-fadeIn">
      {/* Game Center Header */}
      <div className="text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gold opacity-5 rounded-full blur-3xl"></div>
        <h2 className="text-5xl font-black text-deep-blue mb-4">مركز التحدي المعرفي 🎮</h2>
        <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg">
          استعد للمغامرة! ألعاب تعليمية متطورة لتثبيت معلومات المنهج بطريقة احترافية وممتعة.
        </p>
      </div>

      {/* Badges Progress */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
        <Badge icon="⏳" label="المؤرخ الزمني" active={badges.timeline} />
        <Badge icon="👑" label="خبير الحكام" active={badges.match} />
        <Badge icon="🗺️" label="المستكشف الجغرافي" active={badges.explorer} />
        <Badge icon="⚔️" label="مبارز الصح والخطأ" active={badges.duel} />
      </div>

      {/* Game Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
        <GameCard 
          title="ترتيب الخط الزمني" 
          desc="تحدي الـ 10 أحداث الكبرى. رتب التاريخ بدقة متناهية من الأقدم للأحدث."
          icon="⏳"
          color="amber"
          difficulty="صعب"
          onClick={() => setActiveGame('timeline')}
        />
        <GameCard 
          title="تحدي القادة" 
          desc="صل بين الحكام ودولهم أو منجزاتهم التاريخية بمستويات صعوبة متدرجة."
          icon="👑"
          color="blue"
          difficulty="متدرج"
          onClick={() => setActiveGame('match')}
        />
        <GameCard 
          title="مستكشف الخرائط" 
          desc="حدد أهم المراكز السكانية والمواقع الاستراتيجية في مصر وآسيا."
          icon="🗺️"
          color="emerald"
          difficulty="متقدم"
          onClick={() => setActiveGame('explorer')}
        />
        <GameCard 
          title="تحدي الصح والخطأ" 
          desc="اختبر سرعتك وحصيلتك المعرفية في لعبة الصح والخطأ الممتعة."
          icon="⚔️"
          color="rose"
          difficulty="سريع"
          onClick={() => setActiveGame('duel')}
        />
      </div>
    </div>
  );
};

const Badge = ({ icon, label, active }: { icon: string, label: string, active: boolean }) => (
  <div className={`flex flex-col items-center gap-3 transition-all duration-700 ${active ? 'scale-110 drop-shadow-xl' : 'opacity-40 grayscale'}`}>
    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-lg border-b-4 transform transition-transform ${active ? 'bg-white border-gold rotate-3' : 'bg-slate-100 border-slate-200'}`}>
      {icon}
    </div>
    <span className={`text-sm font-black ${active ? 'text-deep-blue' : 'text-slate-400'}`}>{label}</span>
  </div>
);

const GameCard = ({ title, desc, icon, color, difficulty, onClick }: any) => {
  const colorClasses: any = {
    amber: 'from-amber-400 to-amber-600 bg-amber-500 shadow-amber-200',
    blue: 'from-blue-500 to-blue-700 bg-blue-600 shadow-blue-200',
    emerald: 'from-emerald-400 to-emerald-600 bg-emerald-500 shadow-emerald-200',
    rose: 'from-rose-400 to-rose-600 bg-rose-500 shadow-rose-200'
  };
  
  return (
    <div 
      className="bg-white rounded-[40px] shadow-xl p-8 border border-slate-50 hover:shadow-2xl transition-all group cursor-pointer h-full flex flex-col relative overflow-hidden active:scale-95"
      onClick={onClick}
    >
      <div className={`absolute -top-16 -left-16 w-40 h-40 bg-gradient-to-br ${colorClasses[color]} opacity-5 rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
      <div className="flex justify-between items-start mb-6">
        <div className="text-6xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">{icon}</div>
        <span className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider ${colorClasses[color]} text-white shadow-md`}>{difficulty}</span>
      </div>
      <h3 className="text-2xl font-black text-deep-blue mb-3 group-hover:text-gold transition-colors">{title}</h3>
      <p className="text-slate-500 leading-relaxed mb-8 flex-grow font-medium text-sm">{desc}</p>
      <div className={`w-full py-4 rounded-2xl font-black text-center transition-all shadow-lg ${colorClasses[color]} text-white group-hover:translate-y-[-4px]`}>
        ابدأ التحدي
      </div>
    </div>
  );
};

// --- Ruler Match Game (Enhanced matching game) ---

const RulerMatchGame = ({ onBack, onWin }: any) => {
  type GameLevel = 'easy' | 'medium' | 'hard' | null;
  const [level, setLevel] = useState<GameLevel>(null);
  const [items, setItems] = useState<any[]>([]);
  const [selected, setSelected] = useState<{ id: string, type: string, idx: number } | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [lives, setLives] = useState(3);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);

  const initLevel = (selectedLevel: GameLevel) => {
    let pairCount = 3;
    let matchType: 'dynasty' | 'achievement' | 'mixed' = 'dynasty';

    if (selectedLevel === 'medium') { pairCount = 4; matchType = 'achievement'; }
    if (selectedLevel === 'hard') { pairCount = 5; matchType = 'mixed'; }

    const subset = [...RULERS].sort(() => Math.random() - 0.5).slice(0, pairCount);
    
    const list = subset.flatMap(r => {
      let targetText = "";
      if (matchType === 'dynasty') targetText = r.dynasty;
      else if (matchType === 'achievement') targetText = r.achievements[0];
      else {
        // mixed
        targetText = Math.random() > 0.5 ? r.dynasty : r.achievements[0];
      }

      return [
        { id: r.id, text: r.name, type: 'ruler' },
        { id: r.id, text: targetText, type: 'info' }
      ];
    });

    setItems(list.sort(() => Math.random() - 0.5));
    setLevel(selectedLevel);
    setMatched([]);
    setLives(3);
    setSelected(null);
  };

  const handleClick = (id: string, type: string, idx: number) => {
    if (matched.includes(id) || (selected && selected.idx === idx)) return;

    if (!selected) {
      setSelected({ id, type, idx });
    } else {
      if (selected.id === id && selected.type !== type) {
        setMatched(prev => [...prev, id]);
        setSelected(null);
        if (matched.length + 1 === items.length / 2) {
          setTimeout(() => onWin(), 1000);
        }
      } else {
        // Wrong match
        setWrongIdx(idx);
        setLives(l => l - 1);
        setTimeout(() => {
          setSelected(null);
          setWrongIdx(null);
        }, 500);

        if (lives <= 1) {
          setTimeout(() => setLevel(null), 1000);
        }
      }
    }
  };

  if (!level) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-[50px] shadow-2xl p-12 text-center animate-fadeIn border-t-[16px] border-blue-600">
        <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-5xl mx-auto mb-8 shadow-inner ring-8 ring-blue-50">👑</div>
        <h3 className="text-4xl font-black text-deep-blue mb-4">تحدي القادة التاريخي</h3>
        <p className="text-slate-500 mb-12 font-bold">اختر مستوى التحدي لربط العباقرة بمنجزاتهم</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <LevelOption title="مبتدئ" icon="🌱" desc="توصيل القائد بالدولة" onClick={() => initLevel('easy')} color="bg-emerald-500" />
          <LevelOption title="متمرس" icon="🛡️" desc="توصيل القائد بالإنجاز" onClick={() => initLevel('medium')} color="bg-blue-500" />
          <LevelOption title="خبير" icon="🔥" desc="تحدي شامل ومختلط" onClick={() => initLevel('hard')} color="bg-rose-500" />
        </div>
        
        <button onClick={onBack} className="mt-12 text-slate-400 font-bold hover:text-blue-600 transition-colors flex items-center justify-center gap-2 mx-auto">
          <span>←</span> العودة للمركز
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-[50px] shadow-2xl p-8 md:p-12 border-t-[16px] border-blue-600 animate-slideUp">
      <div className="flex justify-between items-center mb-10">
        <button onClick={() => setLevel(null)} className="text-slate-400 hover:text-blue-600 font-black flex items-center gap-2">
          <span>←</span> تغيير المستوى
        </button>
        <div className="text-center">
            <h3 className="text-3xl font-black text-deep-blue">توصيل القادة</h3>
            <div className="flex gap-2 justify-center mt-2">
              {[...Array(3)].map((_, i) => (
                <span key={i} className={`text-2xl transition-all duration-300 ${i < lives ? 'scale-100 opacity-100' : 'scale-50 opacity-20 grayscale'}`}>❤️</span>
              ))}
            </div>
        </div>
        <div className="bg-blue-50 text-blue-700 px-6 py-2 rounded-2xl font-black border border-blue-100">
           {matched.length} / {items.length / 2} مكتمل
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item, idx) => {
          const isMatched = matched.includes(item.id);
          const isSelected = selected?.idx === idx;
          const isWrong = wrongIdx === idx;

          return (
            <button
              key={idx}
              disabled={isMatched}
              onClick={() => handleClick(item.id, item.type, idx)}
              className={`p-6 rounded-[32px] border-4 text-center h-40 flex items-center justify-center font-black transition-all duration-300 shadow-md relative group
                ${isMatched ? 'bg-emerald-50 border-emerald-500 text-emerald-600 scale-90 opacity-40' : 
                  (isSelected ? 'bg-blue-600 text-white border-blue-700 shadow-2xl scale-105 z-10' : 
                    (isWrong ? 'bg-rose-500 text-white border-rose-600 animate-shake' : 'bg-slate-50 border-white hover:border-blue-200 hover:bg-white hover:shadow-xl hover:-translate-y-1'))}
              `}
            >
              <span className="text-sm md:text-base leading-snug">{item.text}</span>
              {isMatched && <span className="absolute top-2 right-2 text-xl">✅</span>}
            </button>
          );
        })}
      </div>

      {matched.length === items.length / 2 && (
        <WinModal title="إنجاز تاريخي!" text="لقد نجحت في ربط القادة بمعلوماتهم بدقة تامة." icon="👑" onBack={onBack} />
      )}
    </div>
  );
};

const LevelOption = ({ title, icon, desc, color, onClick }: any) => (
  <button onClick={onClick} className="bg-slate-50 border-2 border-slate-100 p-6 rounded-[32px] hover:border-blue-500 hover:bg-white transition-all group hover:-translate-y-2">
    <div className={`w-14 h-14 ${color} text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:rotate-12 transition-transform`}>{icon}</div>
    <h4 className="text-xl font-black text-deep-blue mb-1">{title}</h4>
    <p className="text-xs text-slate-500 font-bold">{desc}</p>
  </button>
);

// --- Historical Timeline Sort Game ---

const HistoricalTimelineSortGame = ({ onBack, onWin }: any) => {
  const EVENTS = [
    { id: 1, text: 'تأسيس الدولة الطولونية في مصر', year: 868 },
    { id: 2, text: 'تأسيس الدولة الإخشيدية على يد محمد بن طغج', year: 935 },
    { id: 3, text: 'دخول الفاطميين مصر وبناء مدينة القاهرة', year: 969 },
    { id: 4, text: 'تأسيس الجامع الأزهر الشريف', year: 970 },
    { id: 5, text: 'بناء قلعة الجبل (صلاح الدين الأيوبي)', year: 1176 },
    { id: 6, text: 'انتصار صلاح الدين في معركة حطين', year: 1187 },
    { id: 7, text: 'انتصار سيف الدين قطز في معركة عين جالوت', year: 1260 },
    { id: 8, text: 'معركة الريدانية ودخول العثمانيين مصر', year: 1517 },
    { id: 9, text: 'وصول الحملة الفرنسية بقيادة نابليون بونابرت', year: 1798 },
    { id: 10, text: 'معركة أبي قير البحرية وتحطم الأسطول الفرنسي', year: 1799 },
  ];

  const [items, setItems] = useState<any[]>([]);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [isWon, setIsWon] = useState(false);
  const [lives, setLives] = useState(3);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showYears, setShowYears] = useState(false);

  useEffect(() => {
    setItems([...EVENTS].sort(() => Math.random() - 0.5));
  }, []);

  const handleDragStart = (idx: number) => setDraggedIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === idx) return;
    const newItems = [...items];
    const draggedItem = newItems.splice(draggedIdx, 1)[0];
    newItems.splice(idx, 0, draggedItem);
    setDraggedIdx(idx);
    setItems(newItems);
  };

  const checkOrder = () => {
    const isCorrect = items.every((item, idx) => {
      if (idx === 0) return true;
      return item.year >= items[idx - 1].year;
    });

    if (isCorrect) {
      setIsWon(true);
      setShowYears(true);
      onWin();
    } else {
      setLives(l => l - 1);
      setFeedback('الترتيب غير صحيح! حاول مرة أخرى وتذكر تسلسل الدول.');
      if (lives <= 1) {
        setTimeout(() => {
          setLives(3);
          setItems([...EVENTS].sort(() => Math.random() - 0.5));
          setFeedback('انتهت المحاولات! لقد قمنا بإعادة خلط الأحداث لتجرب مجدداً.');
        }, 2000);
      }
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-[50px] shadow-2xl p-8 md:p-12 border-t-[16px] border-amber-500 animate-slideUp relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16"></div>
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <button onClick={onBack} className="text-slate-400 hover:text-amber-500 font-black flex items-center gap-2 group transition-all">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> رجوع
        </button>
        <div className="text-center">
           <h3 className="text-3xl font-black text-deep-blue">المؤرخ الزمني الذكي</h3>
           <div className="flex gap-2 justify-center mt-3">
             {[...Array(3)].map((_, i) => (
               <span key={i} className={`text-2xl transition-all duration-500 ${i < lives ? 'scale-110 opacity-100' : 'scale-75 opacity-20 grayscale'}`}>❤️</span>
             ))}
           </div>
        </div>
        <div className="bg-amber-100 text-amber-700 px-6 py-2 rounded-2xl font-black border border-amber-200">الترتيب: من الأقدم للأحدث</div>
      </div>

      <div className="relative space-y-3 mb-12">
        <div className="absolute top-0 right-6 bottom-0 w-1 bg-slate-100 -z-10 rounded-full"></div>
        {items.map((item, idx) => (
          <div
            key={item.id}
            draggable={!isWon}
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            className={`group p-5 rounded-3xl border-2 flex items-center gap-6 transition-all cursor-grab active:cursor-grabbing hover:shadow-xl
              ${draggedIdx === idx ? 'bg-amber-50 border-amber-300 opacity-40 scale-95' : 'bg-white border-slate-100'}
              ${isWon ? 'border-emerald-500 bg-emerald-50 cursor-default' : ''}
            `}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl transition-all shadow-sm
              ${isWon ? 'bg-emerald-500 text-white' : (draggedIdx === idx ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400')}
            `}>{idx + 1}</div>
            <div className="flex-grow">
              <p className={`font-bold text-lg transition-colors ${isWon ? 'text-emerald-700' : 'text-deep-blue'}`}>{item.text}</p>
              {showYears && <span className="text-xs font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg mt-1 inline-block">عام {Math.floor(item.year)} مـ</span>}
            </div>
            {!isWon && <div className="text-slate-300 text-2xl group-hover:text-amber-300 transition-colors">⋮⋮</div>}
            {isWon && <span className="text-2xl animate-bounce">✅</span>}
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6">
        {feedback && <p className="text-rose-600 font-black animate-shake bg-rose-50 px-6 py-2 rounded-full border border-rose-100">{feedback}</p>}
        {!isWon ? (
          <button onClick={checkOrder} className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-6 rounded-[32px] font-black text-2xl shadow-xl hover:-translate-y-1 transition-all active:scale-95">فحص ترتيب الأحداث 🔍</button>
        ) : (
          <button onClick={onBack} className="w-full bg-emerald-500 text-white py-6 rounded-[32px] font-black text-2xl shadow-xl hover:bg-emerald-600 transition-all active:scale-95">رائع! عودة للألعاب 📜</button>
        )}
      </div>
      {isWon && <WinModal title="مؤرخ حقيقي!" text="لقد أثبتّ قدرة فائقة على فهم التسلسل الزمني لتاريخ مصر العريق." icon="🏛️" onBack={onBack} />}
    </div>
  );
};

// --- Map Explorer Game ---

const MapExplorerGame = ({ onBack, onWin }: any) => {
  const [placed, setPlaced] = useState<string[]>([]);
  const [showInfo, setShowInfo] = useState<string | null>(null);

  const CITIES = [
    { id: 'alex', name: 'الإسكندرية', x: '35%', y: '10%', info: 'أهم موانئ مصر على البحر المتوسط، ومركز تجاري وصناعي عريق منذ العصور القديمة.' },
    { id: 'cairo', name: 'القاهرة', x: '47%', y: '22%', info: 'العاصمة السياسية ومقر الحكم، وتعد أكبر تجمّع سكاني وعمراني في مصر وإفريقيا.' },
    { id: 'sinai', name: 'سيناء', x: '82%', y: '25%', info: 'بوابة مصر الشرقية الاستراتيجية، وتشتهر بمعالمها الدينية والجبلية وسياحة المغامرات.' },
    { id: 'aswan', name: 'أسوان', x: '60%', y: '85%', info: 'مركز سياحي عالمي في جنوب مصر، تشتهر بآثارها العريقة والسد العالي الذي يحمي مصر من الفيضان.' }
  ];

  const handleDrop = (id: string) => {
    if (placed.includes(id)) {
      setShowInfo(id);
      return;
    }
    const newPlaced = [...placed, id];
    setPlaced(newPlaced);
    setShowInfo(id);
    if (newPlaced.length === CITIES.length) {
      setTimeout(() => onWin(), 1500);
    }
  };

  const activeCity = CITIES.find(c => c.id === showInfo);

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-[50px] shadow-2xl p-10 border-t-[16px] border-emerald-500 animate-slideUp">
      <div className="flex justify-between items-center mb-10">
        <button onClick={onBack} className="text-slate-400 hover:text-emerald-500 font-black transition-colors flex items-center gap-2">
          <span>←</span> العودة للمركز
        </button>
        <div className="text-center">
          <h3 className="text-3xl font-black text-deep-blue">مستكشف الخرائط المصري</h3>
          <p className="text-slate-400 font-bold mt-1">حدد المواقع الاستراتيجية لتكشف أسرارها</p>
        </div>
        <div className="bg-emerald-50 text-emerald-700 px-6 py-2 rounded-2xl font-black border border-emerald-100">
           {placed.length} / {CITIES.length} مواقع
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Map View */}
        <div className="lg:col-span-8">
          <div className="relative aspect-video bg-blue-50/50 rounded-[40px] border-4 border-white shadow-xl overflow-hidden group">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-blue-200 stroke-[0.5]">
                 <path d="M10 20 L90 20 M10 40 L90 40 M10 60 L90 60 M10 80 L90 80" />
                 <path d="M20 10 L20 90 M40 10 L40 90 M60 10 L60 90 M80 10 L80 90" />
               </svg>
            </div>

            {CITIES.map(city => (
              <button
                key={city.id}
                onClick={() => handleDrop(city.id)}
                style={{ left: city.x, top: city.y }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full font-black text-sm shadow-lg transition-all flex items-center justify-center
                  ${placed.includes(city.id) ? 'bg-emerald-500 text-white scale-110 z-20' : 'bg-white text-slate-400 hover:scale-125 hover:z-20 border-2 border-emerald-100'}
                  ${showInfo === city.id ? 'ring-8 ring-emerald-500/20' : ''}
                `}
              >
                {placed.includes(city.id) ? '📍' : '؟'}
                {placed.includes(city.id) && (
                   <span className="absolute top-full mt-2 bg-emerald-600 text-white text-[10px] px-2 py-0.5 rounded-lg whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                     {city.name}
                   </span>
                )}
              </button>
            ))}

            {/* Visual Nile (Simplified) */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 pointer-events-none opacity-20">
               <path d="M50 95 Q58 75 58 65 Q58 35 48 22" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
               <path d="M48 22 L35 12 Q48 8 60 12 Z" fill="#3b82f6" opacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:col-span-4 h-full">
           {activeCity ? (
             <div className="bg-emerald-50 rounded-[40px] p-8 border-2 border-emerald-100 h-full animate-slideUp flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-4xl shadow-sm border border-emerald-100">🏛️</div>
                   <div>
                      <h4 className="text-2xl font-black text-emerald-900">{activeCity.name}</h4>
                      <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest">موقع استراتيجي</p>
                   </div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 mb-6 flex-grow">
                   <p className="text-emerald-800 leading-relaxed font-bold text-lg">
                     {activeCity.info}
                   </p>
                </div>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-black italic">
                   <span>✨</span>
                   <span>تم فك شفرة الموقع بنجاح</span>
                </div>
             </div>
           ) : (
             <div className="bg-slate-50 rounded-[40px] p-8 border-2 border-slate-100 h-full flex flex-col items-center justify-center text-center opacity-60">
                <div className="text-6xl mb-6">🛰️</div>
                <h4 className="text-xl font-black text-slate-400">في انتظار التحديد</h4>
                <p className="text-slate-400 font-bold text-sm">انقر على علامات الاستفهام للكشف عن هوية المدينة</p>
             </div>
           )}
        </div>
      </div>

      <div className="mt-12 p-8 bg-blue-50/50 rounded-[32px] border border-blue-100">
         <div className="flex items-start gap-4">
            <span className="text-3xl">💡</span>
            <div>
               <h5 className="font-black text-blue-900 text-lg mb-1">تعليمات المستكشف:</h5>
               <ul className="text-blue-800 font-bold text-sm space-y-2">
                  <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> انقر على علامة الاستفهام لتحديد الموقع وحفظه.</li>
                  <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> بعد التحديد، اقرأ المعلومة الجغرافية لتثبيت المنهج.</li>
                  <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> اكتشف كافة المواقع لتحصل على وسام المستكشف الجغرافي.</li>
               </ul>
            </div>
         </div>
      </div>
      
      {placed.length === CITIES.length && <WinModal title="خبير الجغرافيا!" text="لقد حددت أهم المراكز السكانية بدقة وكشفت كافة المعلومات الجغرافية." icon="🗺️" onBack={onBack} />}
    </div>
  );
};

// --- Historical Fact Duel (True or False) ---

const HistoricalFactDuel = ({ onBack, onWin }: any) => {
    const FACTS = [
        { q: 'تأسست الدولة الفاطمية في مصر على يد أحمد بن طولون.', a: false },
        { q: 'تعد قارة آسيا أكبر قارات العالم من حيث المساحة.', a: true },
        { q: 'معركة حطين هي المعركة التي انتصر فيها صلاح الدين.', a: true }
    ];
    const [idx, setIdx] = useState(0);
    const [score, setScore] = useState(0);

    const handleAnswer = (ans: boolean) => {
        const correct = ans === FACTS[idx].a;
        const newScore = correct ? score + 1 : score;
        setScore(newScore);
        if (idx < FACTS.length - 1) setIdx(idx + 1);
        else {
            if (newScore >= 2) onWin();
            else onBack();
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-[50px] shadow-2xl p-12 text-center animate-slideUp border-t-[16px] border-rose-500">
            <h3 className="text-2xl font-black text-deep-blue mb-10">{FACTS[idx].q}</h3>
            <div className="grid grid-cols-2 gap-4">
                <button onClick={() => handleAnswer(true)} className="bg-emerald-500 text-white py-6 rounded-3xl font-black text-xl hover:bg-emerald-600 transition-all">صح ✅</button>
                <button onClick={() => handleAnswer(false)} className="bg-rose-500 text-white py-6 rounded-3xl font-black text-xl hover:bg-rose-600 transition-all">خطأ ❌</button>
            </div>
        </div>
    );
};

const WinModal = ({ title, text, icon, onBack }: any) => (
  <div className="fixed inset-0 bg-deep-blue/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6 animate-fadeIn">
    <div className="bg-white rounded-[60px] p-16 text-center max-w-lg shadow-2xl border-t-[20px] border-gold animate-bounceIn">
      <div className="text-[120px] mb-12">{icon}</div>
      <h4 className="text-5xl font-black text-deep-blue mb-6">{title}</h4>
      <p className="text-slate-500 mb-12 font-medium text-xl leading-relaxed">{text}</p>
      <button onClick={onBack} className="bg-gold text-deep-blue w-full py-6 rounded-[30px] font-black text-2xl shadow-xl hover:scale-105 transition-transform active:scale-95">
         استلام الوسام الشرفي 📜
      </button>
      <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest mt-6">د. أحمد حمدي عاشور الغول</p>
    </div>
  </div>
);

export default GamesModule;
