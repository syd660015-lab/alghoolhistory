
import React, { useState } from 'react';
import { RULERS, ICONS } from '../constants';
import { Ruler } from '../types';

const HistoryModule: React.FC = () => {
  const [selectedRuler, setSelectedRuler] = useState<Ruler | null>(RULERS[0]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-deep-blue mb-4">تاريخ مصر الإسلامية</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">تعرف على الدول المستقلة التي حكمت مصر، من الطولونيين وحتى المماليك، وأبرز منجزاتهم الحضارية.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Timeline Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-deep-blue mb-6 flex items-center gap-2">
              <ICONS.History className="w-6 h-6 text-gold" />
              تسلسل الحكام
            </h3>
            <div className="relative border-r-2 border-slate-200 pr-6 space-y-8">
              {RULERS.map((ruler) => (
                <div 
                  key={ruler.id}
                  onClick={() => setSelectedRuler(ruler)}
                  className={`relative cursor-pointer transition-all duration-300 ${selectedRuler?.id === ruler.id ? 'scale-105' : 'opacity-70 grayscale hover:grayscale-0 hover:opacity-100'}`}
                >
                  <div className={`absolute -right-[33px] top-1 w-4 h-4 rounded-full border-4 border-white ${selectedRuler?.id === ruler.id ? 'bg-gold' : 'bg-slate-300'}`}></div>
                  <div className={`p-4 rounded-xl ${selectedRuler?.id === ruler.id ? 'bg-deep-blue text-white shadow-md' : 'bg-slate-50 text-deep-blue hover:bg-slate-100'}`}>
                    <p className="text-xs font-bold opacity-80">{ruler.period}</p>
                    <h4 className="font-bold">{ruler.name}</h4>
                    <p className="text-xs opacity-90">{ruler.dynasty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8">
          {selectedRuler && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 border-gold animate-slideUp">
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="inline-block px-3 py-1 bg-gold/10 text-gold rounded-full text-sm font-bold mb-2">
                      {selectedRuler.dynasty}
                    </span>
                    <h3 className="text-4xl font-bold text-deep-blue">{selectedRuler.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-sm">فترة الحكم</p>
                    <p className="text-deep-blue font-bold">{selectedRuler.period}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-deep-blue mb-4 flex items-center gap-2">
                      <ICONS.Scroll className="w-5 h-5 text-gold" />
                      أهم المنجزات
                    </h4>
                    <ul className="space-y-3">
                      {selectedRuler.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700 leading-relaxed">
                          <span className="text-gold mt-1">✦</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-6 flex items-center justify-center text-center">
                    <div>
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <ICONS.History className="w-8 h-8 text-gold" />
                      </div>
                      <p className="text-sm text-slate-500 italic">
                        "التاريخ هو ذاكرة الأمم، وبناء المستقبل يتطلب فهم الماضي"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-10 border-t border-slate-100">
                  <h4 className="text-xl font-bold text-deep-blue mb-4">قصة الحاكم</h4>
                  <p className="text-slate-600 leading-loose">
                    يعتبر {selectedRuler.name} من الشخصيات المحورية في {selectedRuler.dynasty}. 
                    استطاع خلال فترة حكمه ({selectedRuler.period}) أن يترك بصمة واضحة في تاريخ مصر والمنطقة.
                    تميز عهده بالاستقرار والاهتمام بالعمارة والجيش، مما جعل مصر مركزاً قوياً قادراً على مواجهة التحديات الخارجية.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModule;
