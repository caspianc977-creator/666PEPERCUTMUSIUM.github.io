'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import AboutHero from './AboutHero';
import TeamSection from './TeamSection';
import ContactSection from './ContactSection';
import MissionSection from './MissionSection';
import SuggestionForm from '../../components/SuggestionForm';

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AboutHero />
        <MissionSection />
        <TeamSection />
        <ContactSection />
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
    </div>
  );
}