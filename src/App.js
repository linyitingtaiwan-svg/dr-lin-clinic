import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ShieldCheck, 
  Stethoscope, 
  Award, 
  Calendar, 
  ChevronRight, 
  ArrowLeft, 
  CheckCircle2, 
  Zap, 
  Activity 
} from 'lucide-react';

/**
 * 解決顯示問題的說明：
 * 1. 圖標不顯示：請確保在終端機執行過 `npm install lucide-react`
 * 2. 橘色/佈局不顯示：此版本已將 Tailwind 基礎樣式與自定義橘色 CSS 內嵌，解決配置缺失問題。
 */

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // 注入全域樣式：解決 Tailwind 未安裝或 CSS 未加載的問題
  const GlobalStyles = () => (
    <style>{`
      @import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
      
      :root {
        --orange-50: #fff7ed;
        --orange-100: #ffedd5;
        --orange-500: #f97316;
        --orange-600: #ea580c;
        --slate-900: #0f172a;
      }

      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        margin: 0;
        background-color: #f8fafc;
      }

      /* 強制修正橘色類別 */
      .text-orange-500 { color: var(--orange-500) !important; }
      .text-orange-600 { color: var(--orange-600) !important; }
      .bg-orange-50 { background-color: var(--orange-50) !important; }
      .bg-orange-100 { background-color: var(--orange-100) !important; }
      .bg-orange-500 { background-color: var(--orange-500) !important; }
      .bg-orange-600 { background-color: var(--orange-600) !important; }
      .border-orange-500 { border-color: var(--orange-500) !important; }
      .shadow-orange-200 { box-shadow: 0 10px 15px -3px rgba(249, 115, 22, 0.2) !important; }
      
      .prose h2 { color: var(--slate-900); font-weight: 800; margin-top: 2rem; margin-bottom: 1rem; }
      .prose p { margin-bottom: 1.5rem; line-height: 1.8; }
      
      .animate-in { animation: fadeIn 0.5s ease-out; }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `}</style>
  );

  const ServiceCard = ({ title, desc, icon, onClick, isPrimary = false }) => (
    <div className={`p-8 rounded-3xl bg-white border ${isPrimary ? 'border-orange-500 shadow-lg shadow-orange-200' : 'border-gray-100'} hover:border-orange-300 hover:-translate-y-1 transition-all duration-300 cursor-pointer`} onClick={onClick}>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${isPrimary ? 'bg-orange-500 text-white' : 'bg-orange-50 text-orange-500'}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-6">{desc}</p>
      <div className="flex items-center gap-2 text-orange-500 font-bold text-sm">
        詳細資訊 <ChevronRight size={16} />
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="animate-in">
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-50/50 -z-0 rounded-l-full"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-xs font-bold">
                <ShieldCheck size={14} /> 專業、信任、暖心醫療
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                為您的健康 <br />
                <span className="text-orange-500">注入暖心力量</span>
              </h1>
              <p className="text-gray-500 text-lg max-w-lg">
                林醫師泌尿外科以「橘色溫暖」為核心，結合微創技術，為您提供專業且私密的診療體驗。
              </p>
              <button className="px-8 py-4 bg-orange-500 text-white rounded-2xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all">
                預約門診諮詢
              </button>
            </div>
            <div className="flex-1 w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Clinic" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心專長服務</h2>
            <div className="h-1 w-12 bg-orange-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              title="攝護腺肥大治療" 
              desc="從基礎藥物到尖端雷射手術，客製化解決排尿困擾，恢復順暢人生。" 
              icon={<Activity size={28} />} 
              onClick={() => navigateTo('prostate')} 
            />
            <ServiceCard 
              title="尿路結石處置" 
              desc="最新「軟式輸尿管鏡」無創碎石技術，精準解決腎結石與輸尿管結石。" 
              icon={<Zap size={28} />} 
              isPrimary={true}
              onClick={() => navigateTo('article')} 
            />
            <ServiceCard 
              title="男性性功能重建" 
              desc="全方位隱密諮詢與客製化療程，幫助您找回健康自信。" 
              icon={<Award size={28} />} 
              onClick={() => {}} 
            />
          </div>
        </div>
      </section>
    </div>
  );

  const ProstatePage = () => (
    <div className="animate-in bg-white min-h-screen">
      <div className="pt-32 pb-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-2 text-gray-400 hover:text-orange-500 mb-8 font-bold">
            <ArrowLeft size={18} /> 返回首頁
          </button>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-md text-xs font-bold mb-4 inline-block">熟男保健專題</span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">攝護腺肥大治療指引</h1>
          <p className="text-gray-500 font-medium">由泌尿外科 林醫師 親自執筆衛教</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 py-16 prose">
        <div className="bg-orange-50 p-8 rounded-2xl border-l-4 border-orange-500 mb-10 text-gray-700">
          攝護腺肥大是大多數男性步入中老年後的「共同煩惱」。您是否曾感到頻尿、夜尿頻繁？這些都是警訊。
        </div>
        <h2 className="flex items-center gap-2"><CheckCircle2 className="text-orange-500" /> 常見症狀</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
          <li className="bg-gray-50 p-4 rounded-xl">● 排尿中斷、尿流細弱</li>
          <li className="bg-gray-50 p-4 rounded-xl">● 夜間需起床排尿 2 次以上</li>
          <li className="bg-gray-50 p-4 rounded-xl">● 剛排尿完又有尿急感</li>
          <li className="bg-gray-50 p-4 rounded-xl">● 排尿前需費力等待</li>
        </ul>
        <h2 className="mt-12">治療方案</h2>
        <div className="space-y-6">
          <div className="p-6 border border-gray-100 rounded-2xl">
            <h4 className="text-orange-600 font-bold mb-2">1. 藥物保守治療</h4>
            <p>適合初期症狀輕微者，透過放鬆平滑肌改善排尿速度。</p>
          </div>
          <div className="p-6 border-2 border-orange-500 rounded-2xl shadow-lg shadow-orange-50">
            <h4 className="text-orange-600 font-bold mb-2">2. 尖端雷射微創手術</h4>
            <p>如「鈥雷射剜除術 (HoLEP)」，恢復快、出血極少，是目前主流選擇。</p>
          </div>
        </div>
      </div>
    </div>
  );

  const ArticlePage = () => (
    <div className="animate-in bg-white min-h-screen">
      <div className="pt-32 pb-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-2 text-gray-400 hover:text-orange-500 mb-8 font-bold">
            <ArrowLeft size={18} /> 返回首頁
          </button>
          <h1 className="text-4xl font-black text-gray-900">軟式輸尿管鏡：無傷口碎石</h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-lg text-gray-600 leading-relaxed">
          透過可彎曲的軟式內視鏡，我們能經由尿道進入腎臟，利用雷射將結石擊碎，體表完全不會留下傷口。
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <GlobalStyles />
      <nav className={`fixed w-full z-50 transition-all ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Stethoscope size={24} />
            </div>
            <span className="text-xl font-bold text-gray-900">Urol-dr-lin<span className="text-orange-500">.care</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => navigateTo('home')} className="font-bold text-gray-700 hover:text-orange-500">首頁</button>
            <button onClick={() => navigateTo('prostate')} className="font-bold text-gray-700 hover:text-orange-500">攝護腺衛教</button>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-600 transition-all">預約門診</button>
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'prostate' && <ProstatePage />}
      {currentPage === 'article' && <ArticlePage />}

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">© 2025 林醫師泌尿外科專業診所. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;