
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { getExplanation } from '../services/geminiService';

type Region = 'egypt' | 'asia' | 'europe';
type Layer = 'terrain' | 'climate' | 'urban';

interface Hotspot {
  id: string;
  name: string;
  x: string;
  y: string;
  info: string;
  isAiFeatured?: boolean;
}

const GeographyModule: React.FC = () => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [mapRegion, setMapRegion] = useState<Region>('egypt');
  const [mapLayer, setMapLayer] = useState<Layer>('terrain');
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  const handleAskAI = async (topic: string) => {
    setLoading(true);
    const res = await getExplanation(topic);
    setExplanation(res || 'نعتذر، حدث خطأ');
    setLoading(false);
  };

  const mapData: Record<Region, Record<Layer, { title: string; description: string; hotspots: Hotspot[]; color: string }>> = {
    egypt: {
      terrain: {
        title: 'تضاريس مصر التفصيلية',
        description: 'استكشف المرتفعات والمنخفضات ووادي النيل الخصيب.',
        color: 'bg-[#fffbeb]',
        hotspots: [
          { id: 'e-t-1', name: 'جبل سانت كاترين', x: '82%', y: '28%', info: 'أعلى قمة جبلية في مصر (2642م) في قلب جنوب سيناء.' },
          { id: 'e-t-2', name: 'منخفض القطارة', x: '32%', y: '25%', info: 'أكبر منخفض طبيعي في الصحراء الغربية، يقع تحت مستوى سطح البحر.' },
          { id: 'e-t-3', name: 'هضبة الجلف الكبير', x: '20%', y: '75%', info: 'هضبة صخرية شاسعة في جنوب غرب مصر تمتاز بمناظرها الطبيعية الفريدة.' },
          { id: 'e-t-4', name: 'وادي النيل (الصعيد)', x: '58%', y: '65%', info: 'شريط ضيق من الأرض الخصبة يمتد من أسوان جنوباً حتى القاهرة.' },
          { id: 'e-t-5', name: 'دلتا النيل', x: '48%', y: '12%', info: 'أرض زراعية خصبة على شكل مثلث، تكونت من ترسيبات طمي النيل.' }
        ]
      },
      climate: {
        title: 'مناخ القطر المصري',
        description: 'توزيع الأقاليم المناخية والرياح المؤثرة على الزراعة والحياة.',
        color: 'bg-[#eff6ff]',
        hotspots: [
          { id: 'e-c-1', name: 'إقليم البحر المتوسط', x: '45%', y: '5%', info: 'مناخ معتدل يسود السواحل الشمالية مع سقوط أمطار شتوية غزيرة.' },
          { id: 'e-c-2', name: 'الإقليم الصحراوي', x: '35%', y: '55%', info: 'يسود معظم مساحة مصر، ويتميز بالحرارة الشديدة صيفاً والبرودة شتاءً.' },
          { id: 'e-c-3', name: 'منطقة الرياح الموسمية', x: '85%', y: '50%', info: 'تأثير البحر الأحمر والرياح الشمالية الشرقية على المناخ الساحلي.' }
        ]
      },
      urban: {
        title: 'خريطة توزيع السكان والعمران',
        description: 'شاهد تركز السكان في الوادي والدلتا والمناطق الحضارية الكبرى.',
        color: 'bg-[#f0fdf4]',
        hotspots: [
          { id: 'e-u-1', name: 'إقليم القاهرة الكبرى', x: '52%', y: '24%', info: 'أكبر مركز حضري وسياسي، يضم محافظات القاهرة والجيزة والقليوبية.' },
          { id: 'e-u-2', name: 'الوجه البحري (الدلتا)', x: '45%', y: '15%', info: 'تضم محافظات زراعية وصناعية هامة وتتميز بكثافة سكانية عالية جداً.' },
          { id: 'e-u-3', name: 'الوجه القبلي (الصعيد)', x: '58%', y: '75%', info: 'مراكز عمرانية عريقة تمتد على ضفاف النيل حتى السد العالي في أسوان.' },
          { id: 'e-u-4', name: 'محافظات القناة', x: '72%', y: '20%', info: 'بورسعيد والإسماعيلية والسويس، مراكز تجارية عالمية هامة.' }
        ]
      }
    },
    asia: {
      terrain: {
        title: 'تضاريس قارة آسيا الشاملة',
        description: 'من أعلى القمم في الهيمالايا إلى أوسع السهول في سيبيريا.',
        color: 'bg-[#fff7ed]',
        hotspots: [
          { id: 'a-t-size', name: 'اتساع قارة آسيا (أكبر القارات)', x: '12%', y: '35%', info: 'تعتبر آسيا أكبر قارات العالم مساحة (44.2 مليون كم²)، وهي تمتد عبر كافة الأقاليم المناخية تقريباً.', isAiFeatured: true },
          { id: 'a-t-1', name: 'جبال الهيمالايا', x: '55%', y: '55%', info: 'أعلى سلسلة جبلية في العالم، تقع في جنوب وسط آسيا وتضم قمة إيفرست.' },
          { id: 'a-t-2', name: 'هضبة التبت', x: '50%', y: '48%', info: 'تُلقب بسقف العالم، وهي أعلى هضبة في العالم وتحيط بها الجبال الشاهقة.' },
          { id: 'a-t-3', name: 'سهول سيبيريا الشمالية', x: '50%', y: '15%', info: 'أوسع السهول الفيضية في العالم، يمر بها أنهار "أوب، ينسي، لينا" وتتجمد في الشتاء.' },
          { id: 'a-t-4', name: 'هضبة الدكن', x: '52%', y: '70%', info: 'هضبة بركانية قديمة تشغل معظم مساحة شبه الجزيرة الهندية.' },
          { id: 'a-t-5', name: 'سهول دجلة والفرات', x: '25%', y: '45%', info: 'سهول فيضية خصبة في العراق، كانت مهداً لأقدم الحضارات في العالم.' }
        ]
      },
      climate: {
        title: 'الأقاليم المناخية في آسيا',
        description: 'تنوع مناخي فريد يمتد من القطب إلى خط الاستواء.',
        color: 'bg-[#ecfdf5]',
        hotspots: [
          { id: 'a-c-1', name: 'الإقليم الموسمي', x: '65%', y: '68%', info: 'يسود في الهند وجنوب شرق آسيا، ويتميز بأمطار صيفية غزيرة وحرارة مرتفعة.' },
          { id: 'a-c-2', name: 'إقليم التندرا القطبي', x: '50%', y: '5%', info: 'يسود في أقصى شمال آسيا، حيث البرودة القارصة والشتاء الطويل.' },
          { id: 'a-c-3', name: 'الإقليم الاستوائي', x: '70%', y: '85%', info: 'يوجد في جزر إندونيسيا وماليزيا، ويتميز بحرارة مرتفعة وأمطار طوال العام.' }
        ]
      },
      urban: {
        title: 'توزيع السكان والمدن في آسيا',
        description: 'استكشف أضخم التجمعات البشرية والمراكز الاقتصادية الكبرى.',
        color: 'bg-[#f5f3ff]',
        hotspots: [
          { id: 'a-u-1', name: 'إقليم شرق الصين', x: '82%', y: '45%', info: 'أكبر تجمع سكاني وصناعي في العالم، يضم مدن مثل بكين وشنغهاي.' },
          { id: 'a-u-2', name: 'مترو طوكيو العظيم', x: '92%', y: '40%', info: 'أكبر منطقة حضرية في العالم من حيث عدد السكان، مركز مالي وصناعي رائد.' },
          { id: 'a-u-3', name: 'شبه الجزيرة الهندية', x: '55%', y: '68%', info: 'كثافة سكانية هائلة تتركز خاصة في سهل الغانج والمدن الساحلية مثل مومباي.' }
        ]
      }
    },
    europe: {
      terrain: {
        title: 'تضاريس قارة أوروبا',
        description: 'الجبال الالتوائية والسهول الوسطى الفسيحة التي تميز القارة العجوز.',
        color: 'bg-[#fdf4ff]',
        hotspots: [
          { id: 'eu-t-1', name: 'جبال الألب', x: '45%', y: '55%', info: 'أهم سلاسل جبال وسط أوروبا، تمتد في عدة دول منها سويسرا وفرنسا، وتغطيها الثلوج شتاءً.' },
          { id: 'eu-t-2', name: 'السهل الأوروبي العظيم', x: '60%', y: '45%', info: 'أرض زراعية خصبة شاسعة تمتد من جبال الأورال شرقاً حتى المحيط الأطلنطي غرباً.' },
          { id: 'eu-t-3', name: 'جبال البرانس', x: '25%', y: '62%', info: 'سلسلة جبلية تشكل حدوداً طبيعية فاصلة بين فرنسا وإسبانيا.' },
          { id: 'eu-t-4', name: 'جبال الأورال', x: '88%', y: '35%', info: 'سلسلة جبلية قديمة تمثل الحدود الجغرافية الفاصلة بين قارتي أوروبا وآسيا.' },
          { id: 'eu-t-5', name: 'المرتفعات الإسكندنافية', x: '45%', y: '20%', info: 'مرتفعات قديمة تقع في شمال القارة وتتميز بوعورة تضاريسها وتأثيرها على المناخ.' }
        ]
      },
      climate: {
        title: 'الأقاليم المناخية في أوروبا',
        description: 'تنوع مناخي يتأثر بالمحيط الأطلنطي والتيارات الدافئة.',
        color: 'bg-[#f0f9ff]',
        hotspots: [
          { id: 'eu-c-1', name: 'إقليم غرب أوروبا (المحيطي)', x: '25%', y: '45%', info: 'يتميز بسقوط الأمطار طوال العام، وهو دافئ صيفاً ومعتدل شتاءً بفضل تيار الخليج الدافئ.' },
          { id: 'eu-c-2', name: 'إقليم البحر المتوسط', x: '45%', y: '72%', info: 'يسود في جنوب أوروبا، ويمتاز بالحرارة والجفاف صيفاً والاعتدال والمطر شتاءً.' },
          { id: 'eu-c-3', name: 'الإقليم القاري البارد', x: '70%', y: '40%', info: 'يسود في شرق أوروبا، حيث تتزايد القارية وتقل الأمطار بالتدريج كلما اتجهنا شرقاً.' }
        ]
      },
      urban: {
        title: 'مراكز العمران والصناعة في أوروبا',
        description: 'أهم العواصم والمدن التي تمثل عصب الاقتصاد العالمي.',
        color: 'bg-[#fff1f2]',
        hotspots: [
          { id: 'eu-u-1', name: 'لندن وباريس', x: '35%', y: '45%', info: 'عواصم عالمية ومراكز مالية وصناعية كبرى تمثل قلب القارة النابض.' },
          { id: 'eu-u-2', name: 'برلين', x: '52%', y: '45%', info: 'عاصمة ألمانيا وأكبر مركز صناعي وتكنولوجي في أوروبا.' },
          { id: 'eu-u-3', name: 'روما', x: '48%', y: '68%', info: 'عاصمة إيطاليا ومركز تاريخي وسياحي عالمي هام في جنوب القارة.' },
          { id: 'eu-u-4', name: 'موسكو', x: '82%', y: '38%', info: 'أكبر مدن أوروبا سكاناً، والمركز السياسي والاقتصادي لروسيا في القسم الأوروبي.' }
        ]
      }
    }
  };

  const currentData = mapData[mapRegion][mapLayer];

  return (
    <div className="space-y-12 animate-fadeIn pb-20">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-deep-blue mb-4">المستكشف الجغرافي الذكي</h2>
        <p className="text-slate-500 max-w-2xl mx-auto font-medium">رحلة بصرية في تفاصيل مصر، آسيا، وأوروبا - منهج الدراسات الاجتماعية.</p>
      </div>

      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
        <div className="flex flex-col md:flex-row bg-slate-50 border-b border-slate-200">
          {(['egypt', 'asia', 'europe'] as Region[]).map((region) => (
            <button
              key={region}
              onClick={() => { setMapRegion(region); setSelectedHotspot(null); }}
              className={`flex-1 py-6 px-4 font-black transition-all text-lg flex items-center justify-center gap-2 ${mapRegion === region ? 'bg-deep-blue text-white shadow-lg z-10' : 'text-slate-400 hover:text-deep-blue'}`}
            >
              {region === 'egypt' && '🇪🇬 مصر بالتفصيل'}
              {region === 'asia' && '🌏 قارة آسيا'}
              {region === 'europe' && '🇪🇺 قارة أوروبا'}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-10">
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <LayerButton active={mapLayer === 'terrain'} onClick={() => { setMapLayer('terrain'); setSelectedHotspot(null); }} label="التضاريس" icon="⛰️" />
            <LayerButton active={mapLayer === 'climate'} onClick={() => { setMapLayer('climate'); setSelectedHotspot(null); }} label="المناخ" icon="☀️" />
            <LayerButton active={mapLayer === 'urban'} onClick={() => { setMapLayer('urban'); setSelectedHotspot(null); }} label="العمران" icon="🏙️" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 relative">
              <div 
                key={`${mapRegion}-${mapLayer}`}
                className={`aspect-[16/10] rounded-[40px] ${currentData.color} border-[6px] border-white shadow-2xl relative overflow-hidden transition-all duration-700 ease-in-out animate-zoomIn`}
              >
                {/* SVG Maps with Enhanced Layer-Specific Details */}
                <svg viewBox="0 0 100 100" className="w-full h-full p-6 drop-shadow-xl transition-all duration-500">
                   <defs>
                     <linearGradient id="peakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                       <stop offset="0%" style={{ stopColor: '#78350f', stopOpacity: 1 }} />
                       <stop offset="100%" style={{ stopColor: '#b45309', stopOpacity: 0.8 }} />
                     </linearGradient>
                     <linearGradient id="plateauGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                       <stop offset="0%" style={{ stopColor: '#d97706', stopOpacity: 0.6 }} />
                       <stop offset="100%" style={{ stopColor: '#fbbf24', stopOpacity: 0.3 }} />
                     </linearGradient>
                   </defs>

                   {mapRegion === 'egypt' && (
                     <g className="animate-fadeIn">
                        {/* Map Boundary */}
                        <path d="M15 5 L85 5 L90 95 L10 95 Z" fill="white" stroke="#1e3a8a" strokeWidth="0.5" className="opacity-40" />
                        
                        {/* Nile River and Delta */}
                        <path d="M50 95 Q58 75 58 65 Q58 35 48 22" fill="none" stroke="#3b82f6" strokeWidth={mapLayer === 'urban' ? "2" : "1.2"} strokeLinecap="round" className="transition-all duration-500" />
                        <path d="M48 22 L35 12 Q48 8 60 12 Z" fill={mapLayer === 'urban' ? "#4ade80" : "#86efac"} fillOpacity={mapLayer === 'urban' ? "0.6" : "0.3"} stroke="#22c55e" strokeWidth="0.5" />

                        {mapLayer === 'terrain' && (
                          <g className="animate-fadeIn">
                             {/* Detailed Topography for Egypt */}
                             {/* Western Desert Plateaus */}
                             <path d="M15 20 Q25 15 35 25 T45 20" fill="none" stroke="#d4af37" strokeWidth="0.2" opacity="0.3" />
                             <path d="M15 40 Q25 35 35 45 T45 40" fill="none" stroke="#d4af37" strokeWidth="0.2" opacity="0.3" />
                             <path d="M15 60 Q25 55 35 65 T45 60" fill="none" stroke="#d4af37" strokeWidth="0.2" opacity="0.3" />
                             
                             {/* Gilf Kebir (High Plateau) */}
                             <path d="M15 70 Q20 65 25 75 Q28 85 18 88 Z" fill="url(#plateauGrad)" stroke="#b45309" strokeWidth="0.3" opacity="0.6" />
                             
                             {/* Red Sea Mountains (Eastern Desert) */}
                             <path d="M75 20 Q80 40 85 90" fill="none" stroke="#b45309" strokeWidth="4" opacity="0.1" strokeLinecap="round" />
                             <path d="M75 15 L78 5 L82 15 Z" fill="url(#peakGrad)" stroke="#78350f" strokeWidth="0.2" />
                             <path d="M80 30 L84 20 L88 30 Z" fill="url(#peakGrad)" stroke="#78350f" strokeWidth="0.2" />
                             <path d="M82 55 L85 40 L88 55 Z" fill="url(#peakGrad)" stroke="#78350f" strokeWidth="0.2" />
                             
                             {/* Sinai Mountains */}
                             <path d="M78 25 L82 18 L86 25 Z" fill="#78350f" stroke="#451a03" strokeWidth="0.3" />
                             <circle cx="82" cy="22" r="1.5" fill="white" opacity="0.5" /> {/* Saint Catherine Snow/Peak */}

                             {/* Qattara Depression */}
                             <ellipse cx="32" cy="25" rx="10" ry="6" fill="#a16207" opacity="0.15" stroke="#713f12" strokeWidth="0.1" strokeDasharray="1,1" />
                             
                             {/* Contour Lines Illustration */}
                             <path d="M50 35 C 55 35, 60 40, 60 50" fill="none" stroke="#d4af37" strokeWidth="0.1" opacity="0.2" />
                             <path d="M50 45 C 55 45, 65 50, 65 60" fill="none" stroke="#d4af37" strokeWidth="0.1" opacity="0.2" />
                          </g>
                        )}
                        {mapLayer === 'climate' && (
                          <g className="animate-fadeIn">
                             <rect x="10" y="5" width="80" height="15" fill="#3b82f6" opacity="0.15" />
                             <rect x="10" y="20" width="80" height="75" fill="#f97316" opacity="0.05" />
                             <path d="M85 45 L95 40 M85 55 L95 50" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2,2" />
                          </g>
                        )}
                        {mapLayer === 'urban' && (
                          <g className="animate-fadeIn">
                             <circle cx="52" cy="24" r="4" fill="#1e3a8a" opacity="0.1" />
                             <path d="M45 15 L55 15 L50 25 Z" fill="#1e3a8a" opacity="0.05" />
                          </g>
                        )}
                     </g>
                   )}

                   {mapRegion === 'asia' && (
                     <g className="animate-fadeIn">
                        <path d="M5 25 L20 10 L45 5 L80 10 L95 25 L98 50 L90 75 L80 90 L65 95 L50 85 L40 95 L25 80 L15 65 L5 55 Z" fill="white" stroke="#1e3a8a" strokeWidth="0.5" className="opacity-40" />
                        {mapLayer === 'terrain' && (
                          <g className="animate-fadeIn">
                             <path d="M45 50 L55 50 L65 60 L55 65 Z" fill="#92400e" opacity="0.3" />
                             <rect x="40" y="10" width="30" height="15" fill="#1e3a8a" opacity="0.05" />
                          </g>
                        )}
                        {mapLayer === 'climate' && (
                          <g className="animate-fadeIn">
                             <rect x="5" y="5" width="90" height="15" fill="#60a5fa" opacity="0.2" />
                             <path d="M60 60 Q75 75 80 90" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,2" />
                          </g>
                        )}
                        {mapLayer === 'urban' && (
                          <g className="animate-fadeIn">
                             <circle cx="82" cy="45" r="5" fill="#1e3a8a" opacity="0.1" />
                             <circle cx="92" cy="40" r="3" fill="#1e3a8a" opacity="0.1" />
                             <circle cx="55" cy="68" r="4" fill="#1e3a8a" opacity="0.1" />
                          </g>
                        )}
                     </g>
                   )}

                   {mapRegion === 'europe' && (
                     <g className="animate-fadeIn">
                        <path d="M10 40 L15 30 L25 20 L40 10 L60 5 L85 10 L95 30 L90 60 L75 85 L50 90 L30 85 L15 70 Z" fill="white" stroke="#1e3a8a" strokeWidth="0.5" className="opacity-40" />
                        {mapLayer === 'terrain' && (
                          <g className="animate-fadeIn">
                             <path d="M40 50 L50 50 L45 65 Z" fill="#b45309" opacity="0.3" />
                             <path d="M22 60 L28 60 L25 65 Z" fill="#b45309" opacity="0.3" />
                             <path d="M85 20 L90 20 L88 50 Z" fill="#b45309" opacity="0.3" />
                             <path d="M50 35 L80 30 L85 55 L55 55 Z" fill="#1e3a8a" opacity="0.05" />
                             <path d="M40 15 L50 15 L45 30 Z" fill="#b45309" opacity="0.3" />
                          </g>
                        )}
                        {mapLayer === 'climate' && (
                          <g className="animate-fadeIn">
                             <path d="M5 20 Q20 40 15 80" fill="none" stroke="#3b82f6" strokeWidth="3" className="animate-pulse opacity-20" />
                             <rect x="25" y="65" width="50" height="20" fill="#fbbf24" opacity="0.1" rx="5" />
                             <rect x="30" y="5" width="40" height="20" fill="#60a5fa" opacity="0.15" rx="5" />
                          </g>
                        )}
                        {mapLayer === 'urban' && (
                          <g className="animate-fadeIn">
                             <circle cx="35" cy="45" r="6" fill="#1e3a8a" opacity="0.1" />
                             <circle cx="52" cy="45" r="5" fill="#1e3a8a" opacity="0.1" />
                             <circle cx="82" cy="38" r="5" fill="#1e3a8a" opacity="0.1" />
                             <circle cx="48" cy="68" r="4" fill="#1e3a8a" opacity="0.1" />
                          </g>
                        )}
                     </g>
                   )}
                </svg>

                {/* Highly Interactive Hotspots */}
                {currentData.hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedHotspot(spot)}
                    style={{ left: spot.x, top: spot.y }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all group z-30 animate-fadeIn"
                  >
                    <div className={`relative flex items-center justify-center transition-transform duration-300 ${selectedHotspot?.id === spot.id ? 'scale-150' : 'hover:scale-125'}`}>
                      <div className={`absolute inset-0 rounded-full animate-ping opacity-40 ${selectedHotspot?.id === spot.id ? 'bg-gold' : 'bg-deep-blue'}`}></div>
                      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-[3px] border-white shadow-2xl flex items-center justify-center transition-all ${selectedHotspot?.id === spot.id ? 'bg-gold text-deep-blue rotate-[360deg]' : 'bg-deep-blue text-white'} ${spot.isAiFeatured ? 'ring-4 ring-gold/40' : ''}`}>
                         <span className="text-xs md:text-sm">{spot.isAiFeatured ? '✨' : '📍'}</span>
                      </div>
                    </div>
                    {selectedHotspot?.id !== spot.id && (
                      <span className="absolute top-full mt-3 bg-deep-blue/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black text-white shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                        {spot.name}
                      </span>
                    )}
                  </button>
                ))}

                <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-xl p-6 rounded-[32px] shadow-2xl border border-white/50 max-w-[220px] transform hover:scale-105 transition-transform animate-slideUp">
                  <h4 className="text-sm font-black text-deep-blue mb-2 flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full animate-pulse ${mapLayer === 'terrain' ? 'bg-orange-500' : mapLayer === 'climate' ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
                    {currentData.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-bold">{currentData.description}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 h-full flex flex-col">
              {selectedHotspot ? (
                <div className="bg-slate-50 rounded-[40px] p-8 md:p-10 border border-slate-200 h-full flex flex-col animate-slideUp">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex-grow">
                      <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold rounded-2xl text-[11px] font-black mb-3 uppercase tracking-wider border border-gold/10">
                        {selectedHotspot.isAiFeatured ? 'رؤية ذكية مفعلة' : 'معلم جغرافي'}
                      </span>
                      <h4 className="text-3xl font-black text-deep-blue leading-tight">{selectedHotspot.name}</h4>
                    </div>
                    <button onClick={() => setSelectedHotspot(null)} className="text-slate-300 hover:text-red-500 transition-colors text-3xl p-1">✕</button>
                  </div>
                  
                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 mb-8 flex-grow">
                    <p className="text-slate-700 leading-loose text-lg font-bold">
                      {selectedHotspot.info}
                    </p>
                    {selectedHotspot.isAiFeatured && (
                       <div className="mt-4 p-3 bg-gold/5 rounded-2xl border border-gold/10 flex items-center gap-3">
                          <span className="text-xl">✨</span>
                          <p className="text-[12px] text-gold font-black">هذا المعلم مدعوم بشرح تفصيلي من المعلم الذكي</p>
                       </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <button 
                      onClick={() => handleAskAI(selectedHotspot.name + (selectedHotspot.isAiFeatured ? " وأهميتها كأكبر قارات العالم" : ""))}
                      className={`w-full py-6 rounded-[24px] font-black text-lg flex items-center justify-center gap-4 transition-all shadow-xl active:scale-95 ${selectedHotspot.isAiFeatured ? 'bg-gold text-deep-blue hover:bg-gold/90' : 'bg-deep-blue text-white hover:bg-blue-900'}`}
                    >
                      <span className="text-2xl">{selectedHotspot.isAiFeatured ? '✨' : '🤖'}</span> 
                      {selectedHotspot.isAiFeatured ? 'توليد شرح ذكي متقدم' : 'اسأل المعلم الذكي للمزيد'}
                    </button>
                    <p className="text-[10px] text-slate-400 text-center italic font-bold">سيقوم المعلم الذكي بتحليل الموقع بناءً على منهجك</p>
                  </div>
                </div>
              ) : (
                <div className="bg-blue-50/50 rounded-[40px] p-10 border border-blue-100 h-full flex flex-col items-center justify-center text-center group">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl mb-8 shadow-xl group-hover:scale-110 transition-transform ring-[12px] ring-blue-50">🧭</div>
                  <h4 className="text-2xl font-black text-deep-blue mb-4">ابدأ جولتك الاستكشافية</h4>
                  <p className="text-slate-500 leading-relaxed font-bold">
                    اضغط على أي من النقاط المضيئة في الخريطة المكبرة لتتعرف على أهم المعالم في {mapRegion === 'egypt' ? 'وطنك مصر' : mapRegion === 'asia' ? 'قارة آسيا' : 'قارة أوروبا'}.
                  </p>
                  <div className="mt-8 flex gap-3">
                    <div className="w-3 h-3 bg-gold rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-gold rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-3 h-3 bg-gold rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {(loading || explanation) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-deep-blue/70 backdrop-blur-xl" onClick={() => !loading && setExplanation('')}>
          <div className="bg-white rounded-[40px] p-8 md:p-12 max-w-2xl w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.4)] relative animate-bounceIn border-t-[12px] border-gold" onClick={e => e.stopPropagation()}>
             {!loading && <button onClick={() => setExplanation('')} className="absolute top-8 left-8 text-slate-300 hover:text-deep-blue text-4xl font-black p-2 transition-colors">✕</button>}
             
             <div className="flex items-center gap-6 mb-10">
               <div className="w-20 h-20 bg-gold rounded-[24px] flex items-center justify-center text-4xl shadow-2xl border-4 border-white transform -rotate-3 hover:rotate-0 transition-transform">👨‍🏫</div>
               <div>
                  <h4 className="text-3xl font-black text-deep-blue">توضيح المعلم الذكي</h4>
                  <p className="text-gold font-bold text-sm tracking-widest mt-1">بناءً على المنهج الدراسي المصري</p>
               </div>
             </div>

             {loading ? (
               <div className="py-12 text-center">
                 <div className="w-20 h-20 border-8 border-gold border-t-deep-blue rounded-full animate-spin mx-auto mb-8 shadow-inner"></div>
                 <p className="text-deep-blue font-black text-2xl animate-pulse">جاري صياغة شرح ممتع ومبسط لك...</p>
                 <p className="text-slate-400 mt-2 font-bold">انتظر ثوانٍ قليلة</p>
               </div>
             ) : (
               <div className="prose prose-slate max-w-none text-right">
                 <div className="text-slate-700 leading-[2.2] text-xl whitespace-pre-wrap font-bold">
                   {explanation}
                 </div>
                 <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
                    <div className="text-xs text-slate-400 flex flex-col items-end">
                       <span className="font-bold text-deep-blue">د. أحمد حمدي عاشور الغول</span>
                       <span>المعلم الذكي - نسخة 2025</span>
                    </div>
                    <button 
                      onClick={() => setExplanation('')}
                      className="bg-slate-100 text-slate-500 px-8 py-3 rounded-2xl font-black hover:bg-deep-blue hover:text-white transition-all shadow-sm"
                    >
                      إغلاق النافذة
                    </button>
                 </div>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};

interface LayerButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: string;
}

const LayerButton: React.FC<LayerButtonProps> = ({ active, onClick, label, icon }) => (
  <button 
    onClick={onClick}
    className={`px-10 py-5 rounded-[24px] flex items-center gap-3 font-black transition-all border-4 text-sm md:text-lg ${active ? 'bg-white text-deep-blue border-gold shadow-2xl scale-110 z-10 ring-4 ring-gold/10' : 'bg-slate-50 text-slate-400 border-transparent hover:border-slate-200 hover:bg-white hover:shadow-md'}`}
  >
    <span className={`text-2xl transition-transform duration-300 ${active ? 'scale-125 rotate-12' : ''}`}>{icon}</span>
    {label}
  </button>
);

export default GeographyModule;
