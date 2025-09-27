？
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HeritagePlanHero from './HeritagePlanHero';
import CourseModules from './CourseModules';
import TeachingMethods from './TeachingMethods';
import RecordingTechnology from './RecordingTechnology';
import GlobalPromotion from './GlobalPromotion';
import JoinPlan from './JoinPlan';
import SuggestionForm from '../../components/SuggestionForm';

export default function HeritagePlan() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <HeritagePlanHero />
        <CourseModules />
        <TeachingMethods />
        <RecordingTechnology />
        <GlobalPromotion />
        <JoinPlan />
      </main>
      <div className="bg-gray-100 py-8">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">欢迎提交您的建议/信息</h2>
          <div className="max-w-xl mx-auto">
            <SuggestionForm />
          </div>
        </div>
      </div>
      <Footer />
      
      {/* Critical CSS for performance optimization */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;900&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          padding: 0;
          font-family: 'Noto Sans SC', 'Source Han Sans CN', system-ui, -apple-system, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .will-change-transform { will-change: transform, opacity; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
        .gpu-accelerated {
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000;
        }
        button:focus-visible, a:focus-visible {
          outline: 2px solid #0EA5E9;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}
