import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseMe } from './components/WhyChooseMe';
import { Skills } from './components/Skills';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { EmailSettingsModal } from './components/EmailSettingsModal';
import { EmailJSSettings } from './types';

export default function App() {
  const [emailSettings, setEmailSettings] = useState<EmailJSSettings>({
    web3FormsAccessKey: 'baf85de4-58a6-4433-a945-e50f58646c31',
    publicKey: '',
    serviceId: '',
    templateId: '',
  });

  const [isEmailSettingsOpen, setIsEmailSettingsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('emailjs_settings_zayd');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setEmailSettings({
          web3FormsAccessKey: parsed.web3FormsAccessKey || 'baf85de4-58a6-4433-a945-e50f58646c31',
          publicKey: parsed.publicKey || '',
          serviceId: parsed.serviceId || '',
          templateId: parsed.templateId || '',
        });
      } catch (e) {
        console.error('Failed to parse saved EmailJS settings', e);
      }
    }
  }, []);

  const handleSaveEmailSettings = (newSettings: EmailJSSettings) => {
    setEmailSettings(newSettings);
    localStorage.setItem('emailjs_settings_zayd', JSON.stringify(newSettings));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      <Navbar onOpenEmailSettings={() => setIsEmailSettingsOpen(true)} />
      
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseMe />
        <Skills />
        <Portfolio />
        <Testimonials />
        <Contact
          emailSettings={emailSettings}
          onOpenEmailSettings={() => setIsEmailSettingsOpen(true)}
        />
        <CTASection />
      </main>

      <Footer />

      <EmailSettingsModal
        isOpen={isEmailSettingsOpen}
        onClose={() => setIsEmailSettingsOpen(false)}
        onSave={handleSaveEmailSettings}
        currentSettings={emailSettings}
      />
    </div>
  );
}
