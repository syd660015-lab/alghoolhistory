
import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { Question, UnitType } from '../types';

const QuizModule: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<UnitType>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const startQuiz = (unit: UnitType) => {
    let filtered = [...QUESTIONS];
    
    if (unit === 'population') {
      filtered = QUESTIONS.filter(q => ['g1', 'g2', 'g3', 'g4', 'g5', 'g11', 'g12', 'g13', 'g14', 'g15'].includes(q.id));
    } else if (unit === 'economics') {
      filtered = QUESTIONS.filter(q => ['g6', 'g7', 'g8', 'g9', 'g10', 'g16', 'g17', 'g18', 'g19', 'g20'].includes(q.id));
    } else if (unit === 'asiaEuropeEconomy') {
      filtered = QUESTIONS.filter(q => ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10'].includes(q.id));
    } else if (unit === 'independent') {
      filtered = QUESTIONS.filter(q => ['t1', 't2', 't3', 't4', 't5', 't11', 't12', 't13', 't14', 't15'].includes(q.id));
    } else if (unit === 'modern') {
      filtered = QUESTIONS.filter(q => ['t6', 't7', 't8', 't9', 't10', 't16', 't17', 't18', 't19', 't20', 't21', 't22', 't23', 't24', 't25', 't26', 't27', 't28', 't29', 't30'].includes(q.id));
    } else {
      // All units - shuffle and take 20 for a comprehensive test
      filtered = [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 20);
    }

    // Shuffle final selection and take top 10 for consistency
    setQuizQuestions(filtered.sort(() => Math.random() - 0.5).slice(0, 10));
    setSelectedUnit(unit || null);
    setCurrentQuestionIdx(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === quizQuestions[currentQuestionIdx].correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < quizQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setSelectedUnit(null);
    setQuizQuestions([]);
    setShowResult(false);
  };

  if (quizQuestions.length === 0) {
    return (
      <div className="max-w-5xl mx-auto py-10 animate-fadeIn px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-deep-blue mb-6">قاعة التقييم الذاتي 🏛️</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            اختر الوحدة التي ترغب في اختبار معلوماتك بها. كل اختبار يحتوي على 10 أسئلة متدرجة الصعوبة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <UnitCard 
            title="جغرافيا: السكان" 
            subtitle="النمو، التوزيع، والخصائص"
            desc="اختبار شامل لـ 10 أسئلة حول سكان مصر وآسيا وأوروبا." 
            icon="👥" 
            color="border-blue-500 bg-blue-50 text-blue-600"
            onClick={() => startQuiz('population')}
          />
          <UnitCard 
            title="جغرافيا: الاقتصاد العام" 
            subtitle="مصر، آسيا، وأوروبا"
            desc="10 أسئلة دقيقة حول الأنشطة الاقتصادية والمنظمات الدولية." 
            icon="🏭" 
            color="border-emerald-500 bg-emerald-50 text-emerald-600"
            onClick={() => startQuiz('economics')}
          />
          <UnitCard 
            title="اقتصاد آسيا وأوروبا" 
            subtitle="الزراعة والصناعة المتطورة"
            desc="10 أسئلة متخصصة في الموارد الاقتصادية خارج القطر المصري." 
            icon="🌍" 
            color="border-indigo-500 bg-indigo-50 text-indigo-600"
            onClick={() => startQuiz('asiaEuropeEconomy')}
          />
          <UnitCard 
            title="تاريخ: الدول المستقلة" 
            subtitle="من الطولونيين إلى الأيوبيين"
            desc="تحدي الـ 10 أسئلة حول قادة مصر العظماء ومنجزاتهم." 
            icon="⚔️" 
            color="border-amber-500 bg-amber-50 text-amber-600"
            onClick={() => startQuiz('independent')}
          />
          <UnitCard 
            title="تاريخ: العصر الحديث" 
            subtitle="المماليك والحملة الفرنسية"
            desc="اختبر معرفتك بـ 10 أسئلة حول صراع القوى والنتائج العلمية." 
            icon="📜" 
            color="border-rose-500 bg-rose-50 text-rose-600"
            onClick={() => startQuiz('modern')}
          />
        </div>

        <button 
          onClick={() => startQuiz(null)}
          className="w-full py-8 bg-deep-blue text-white rounded-[40px] font-black text-2xl shadow-2xl hover:bg-blue-900 transition-all hover:-translate-y-2 flex items-center justify-center gap-6 group"
        >
          <span className="text-4xl group-hover:rotate-12 transition-transform">🏆</span>
          الاختبار الشامل (20 سؤالاً عشوائياً)
        </button>
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentQuestionIdx];
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  if (showResult) {
    const percentage = (score / quizQuestions.length) * 100;
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-[50px] shadow-2xl p-12 text-center animate-bounceIn border-t-[12px] border-gold mt-10">
        <div className="w-32 h-32 bg-gold/10 rounded-[40px] flex items-center justify-center mx-auto mb-10 text-7xl shadow-inner transform rotate-6 hover:rotate-0 transition-transform">
          {percentage >= 90 ? '🥇' : percentage >= 70 ? '🥈' : percentage >= 50 ? '🥉' : '📖'}
        </div>
        <h2 className="text-4xl font-black text-deep-blue mb-4">
          {percentage >= 90 ? 'أداء استثنائي!' : percentage >= 70 ? 'أحسنت جداً!' : percentage >= 50 ? 'مستوى جيد' : 'تحتاج لمزيد من المذاكرة'}
        </h2>
        
        <div className="bg-slate-50 rounded-[40px] p-12 mb-10 border border-slate-100 shadow-inner">
          <div className="flex items-center justify-center gap-6">
             <div className="text-right">
                <p className="text-7xl font-black text-deep-blue">{score}</p>
                <p className="text-gold font-black text-xl">من {quizQuestions.length}</p>
             </div>
             <div className="w-px h-24 bg-slate-200"></div>
             <div className="text-center">
                <p className="text-4xl font-black text-slate-400">{Math.round(percentage)}%</p>
                <p className="text-slate-300 font-bold uppercase tracking-widest text-xs mt-2">النسبة المئوية</p>
             </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => startQuiz(selectedUnit)}
            className="flex-1 bg-deep-blue text-white py-6 rounded-[28px] font-black text-xl hover:bg-blue-900 transition-all shadow-xl active:scale-95"
          >
            إعادة المحاولة
          </button>
          <button 
            onClick={resetQuiz}
            className="flex-1 bg-slate-100 text-slate-500 py-6 rounded-[28px] font-black text-xl hover:bg-slate-200 transition-all active:scale-95"
          >
            تغيير الوحدة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn pb-24 px-4 mt-6">
      {/* Progress Info */}
      <div className="mb-10 flex flex-wrap justify-between items-center gap-6">
        <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-[24px] shadow-sm border border-slate-100">
          <span className="text-slate-400 font-bold">السؤال</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black text-deep-blue">{currentQuestionIdx + 1}</span>
            <span className="text-slate-300 font-bold">/ {quizQuestions.length}</span>
          </div>
        </div>
        
        <div className="flex-grow max-w-md w-full bg-slate-200 h-4 rounded-full overflow-hidden shadow-inner">
           <div 
             className="h-full bg-gold transition-all duration-700 ease-out"
             style={{ width: `${((currentQuestionIdx + 1) / quizQuestions.length) * 100}%` }}
           ></div>
        </div>

        <div className="bg-gold/10 px-8 py-4 rounded-[24px] border border-gold/20 flex items-center gap-3">
          <span className="text-2xl">⭐</span>
          <span className="text-gold font-black text-xl">{score}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-[60px] shadow-2xl p-10 md:p-16 border-b-[20px] border-deep-blue relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-deep-blue opacity-[0.02] rounded-full -mr-32 -mt-32"></div>
        
        <h3 className="text-2xl md:text-3xl font-black text-deep-blue mb-16 leading-[1.7] text-right">
          {currentQuestion.text}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {currentQuestion.options.map((option, idx) => {
            let btnStyle = 'bg-slate-50 border-slate-100 hover:border-gold hover:bg-white hover:shadow-xl hover:-translate-y-1';
            let txtStyle = 'text-slate-700';
            let icon = <span className="w-8 h-8 rounded-full border-2 border-slate-200 flex items-center justify-center text-xs text-slate-300 group-hover:border-gold group-hover:text-gold transition-colors">{String.fromCharCode(65 + idx)}</span>;

            if (isAnswered) {
              if (idx === currentQuestion.correctIndex) {
                btnStyle = 'bg-emerald-500 border-emerald-500 shadow-emerald-200 scale-105 z-10 text-white';
                txtStyle = 'text-white';
                icon = <span className="text-2xl">✅</span>;
              } else if (idx === selectedOption) {
                btnStyle = 'bg-rose-500 border-rose-500 shadow-rose-200 text-white animate-shake';
                txtStyle = 'text-white';
                icon = <span className="text-2xl">❌</span>;
              } else {
                btnStyle = 'bg-slate-50 border-slate-100 opacity-30 grayscale';
                txtStyle = 'text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleOptionClick(idx)}
                className={`group p-8 rounded-[36px] border-4 text-right transition-all duration-300 font-black text-xl flex items-center justify-between gap-4 shadow-sm ${btnStyle} ${txtStyle}`}
              >
                <span className="flex-grow">{option}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="space-y-8 animate-slideUp mb-12">
            <div className={`flex items-center gap-6 p-8 rounded-[40px] border-4 shadow-xl ${isCorrect ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'}`}>
               <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-4xl shadow-sm">
                 {isCorrect ? '✨' : '🧐'}
               </div>
               <div>
                  <h4 className="font-black text-2xl">{isCorrect ? 'أحسنت القول!' : 'تحتاج لتركيز أكبر'}</h4>
                  <p className="text-lg font-medium opacity-80">{isCorrect ? 'معلوماتك دقيقة ومنظمة.' : 'راجع المعلومة الموضحة أدناه.'}</p>
               </div>
            </div>

            <div className="bg-blue-50/80 backdrop-blur-sm border-2 border-blue-100 p-10 rounded-[48px] shadow-inner">
              <h4 className="text-blue-900 font-black mb-4 flex items-center gap-4 text-xl">
                <span className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md">💡</span> 
                توضيح المعلم:
              </h4>
              <p className="text-blue-800 leading-[2] font-bold text-xl">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className={`w-full py-8 rounded-[32px] font-black text-2xl transition-all shadow-2xl flex items-center justify-center gap-6 group ${isAnswered ? 'bg-gold text-deep-blue hover:shadow-gold/40 hover:-translate-y-2' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
        >
          {currentQuestionIdx === quizQuestions.length - 1 ? 'إنهاء التقييم وعرض النتائج' : 'السؤال التالي'}
          <span className={`text-3xl transition-transform ${isAnswered ? 'group-hover:-translate-x-3' : ''}`}>←</span>
        </button>
      </div>
      
      <div className="mt-12 text-center">
        <button onClick={resetQuiz} className="text-slate-400 hover:text-deep-blue font-black text-lg transition-all flex items-center justify-center gap-3 mx-auto px-10 py-4 rounded-full hover:bg-slate-100">
           تراجع عن الاختبار والعودة لاختيار الوحدات
        </button>
      </div>
    </div>
  );
};

const UnitCard = ({ title, subtitle, desc, icon, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`p-10 rounded-[50px] border-4 transition-all duration-500 text-right flex flex-col items-start group hover:-translate-y-4 hover:shadow-2xl h-full ${color}`}
  >
    <div className="w-20 h-20 bg-white rounded-[30px] flex items-center justify-center text-5xl mb-8 shadow-md group-hover:rotate-[15deg] transition-transform">
      {icon}
    </div>
    <h3 className="text-2xl md:text-3xl font-black mb-1">{title}</h3>
    <p className="text-sm font-black opacity-60 mb-4 uppercase tracking-widest">{subtitle}</p>
    <p className="text-base md:text-lg font-medium opacity-80 leading-relaxed mb-10">{desc}</p>
    <div className="mt-auto w-full py-4 bg-white rounded-[24px] font-black text-center transition-all group-hover:bg-deep-blue group-hover:text-white group-hover:shadow-lg">
       ابدأ الاختبار الآمن
    </div>
  </button>
);

export default QuizModule;
