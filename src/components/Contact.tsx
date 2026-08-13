import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { Mail, Phone, Building, User, Send, CheckCircle2, AlertCircle, Settings, MessageSquare, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData, EmailJSSettings } from '../types';

interface ContactProps {
  emailSettings: EmailJSSettings;
  onOpenEmailSettings: () => void;
}

export const Contact: React.FC<ContactProps> = ({ emailSettings, onOpenEmailSettings }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [lastMailtoUrl, setLastMailtoUrl] = useState<string>('');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>('');

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    const { publicKey, serviceId, templateId } = emailSettings;

    // Check if EmailJS credentials are configured
    const isEmailJSConfigured =
      publicKey &&
      serviceId &&
      templateId &&
      !publicKey.includes('YOUR_') &&
      !serviceId.includes('YOUR_') &&
      !templateId.includes('YOUR_');

    try {
      // 1. Submit to Backend API Route /api/send-email (which proxies to Web3Forms / SMTP)
      let serverResponse: any = null;
      try {
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            web3FormsAccessKey: emailSettings.web3FormsAccessKey,
          }),
        });
        if (res.ok) {
          serverResponse = await res.json();
          if (serverResponse.mailtoUrl) setLastMailtoUrl(serverResponse.mailtoUrl);
          if (serverResponse.whatsappUrl) setLastWhatsappUrl(serverResponse.whatsappUrl);
        }
      } catch (apiErr) {
        console.warn('Backend API submission warning:', apiErr);
      }

      // 2. Direct Web3Forms submission from client side
      const activeW3fKey = emailSettings.web3FormsAccessKey || 'baf85de4-58a6-4433-a945-e50f58646c31';
      if (activeW3fKey) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: activeW3fKey,
              name: formData.fullName,
              email: formData.email,
              phone: formData.phone || 'N/A',
              business_name: formData.businessName || 'N/A',
              subject: `[Abdul-Rauf Tech Hub] ${formData.subject} - ${formData.fullName}`,
              message: formData.message,
              from_name: 'Abdul-Rauf Tech Hub Portfolio',
            }),
          });
        } catch (w3fErr) {
          console.warn('Direct Web3Forms client-side warning:', w3fErr);
        }
      }

      // 2. Submit to EmailJS if configured
      if (isEmailJSConfigured) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.fullName,
            reply_to: formData.email,
            phone: formData.phone,
            business_name: formData.businessName || 'N/A',
            subject: formData.subject,
            message: formData.message,
            to_name: PERSONAL_INFO.fullName,
          },
          publicKey
        );
      }

      // Direct mailto & whatsapp fallbacks if server response didn't provide them
      const fallbackMailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(`[Website Lead] ${formData.subject} - ${formData.fullName}`)}&body=${encodeURIComponent(`Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nBusiness: ${formData.businessName || 'N/A'}\n\n${formData.message}`)}`;
      const fallbackWhatsapp = `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi Abdul-Rauf, I sent a project request from your website:\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nService: ${formData.subject}\nMessage: ${formData.message}`)}`;

      setLastMailtoUrl(serverResponse?.mailtoUrl || fallbackMailto);
      setLastWhatsappUrl(serverResponse?.whatsappUrl || fallbackWhatsapp);

      setSubmitStatus('success');
      setStatusMessage(
        `Thank you, ${formData.fullName}! Your message has been sent to ${PERSONAL_INFO.email}.`
      );

      // Celebrate with confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#eab308', '#10b981'],
      });

      // Clear form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        businessName: '',
        subject: '',
        message: '',
      });
    } catch (error: any) {
      console.error('Submission Error:', error);
      setSubmitStatus('error');
      setStatusMessage(
        error?.text || 'Failed to process message. You can launch your email client or WhatsApp directly below.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Contact <span className="gold-text">Abdul-Rauf</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            Have a project in mind? Send a direct message below or connect via WhatsApp for an immediate response.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Business Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card-blue p-8 rounded-3xl border border-blue-500/30 space-y-6 shadow-2xl">
              <h3 className="text-2xl font-bold text-white font-heading border-b border-slate-800 pb-4">
                Business Info
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Full Name</span>
                    <p className="text-base font-bold text-white font-heading">{PERSONAL_INFO.fullName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Business Name</span>
                    <p className="text-base font-bold text-white font-heading">{PERSONAL_INFO.businessName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Email Address</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-bold text-amber-400 hover:underline block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Phone Number</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-base font-bold text-white hover:text-amber-400 transition-colors block"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-slate-800">
                <a
                  href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=Hi%20Abdul-Rauf,%20I'd%20like%20to%20hire%20you%20for%20a%20project!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-2xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 transition-all hover:scale-102"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* EmailJS Settings Toggle Notice */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-white">EmailJS Status:</p>
                  <p className="text-slate-400">
                    {emailSettings.publicKey ? 'Custom Keys Set' : 'Using Ready Simulator'}
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenEmailSettings}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold border border-slate-700"
              >
                Configure Keys
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Email Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-white font-heading">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Fill out the form below. Messages are sent straight to {PERSONAL_INFO.email}.
                </p>
              </div>

              {submitStatus === 'success' && (
                <div className="p-5 rounded-2xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-xs space-y-3 animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-white">Message Dispatched Successfully!</p>
                      <p className="mt-0.5 leading-relaxed text-emerald-200">{statusMessage}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-emerald-800/60 flex flex-wrap gap-2.5">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-blue-900/80 hover:bg-blue-800 text-blue-200 font-bold text-xs flex items-center gap-1.5 border border-blue-500/40 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-amber-400" />
                        <span>Open Mail App / Send Direct</span>
                      </a>
                    )}
                    {lastWhatsappUrl && (
                      <a
                        href={lastWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 font-bold text-xs flex items-center gap-1.5 border border-emerald-500/40 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Send Copy via WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs flex items-start gap-3 animate-fadeIn">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm">Submission Error</p>
                    <p className="mt-0.5 leading-relaxed">{statusMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Full Name <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Alhassan Ibrahim"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 ${
                        errors.fullName ? 'border-rose-500' : 'border-slate-700'
                      }`}
                    />
                    {errors.fullName && <p className="text-[10px] text-rose-400 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Email Address <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. client@gmail.com"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 ${
                        errors.email ? 'border-rose-500' : 'border-slate-700'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-rose-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Phone Number <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 0558242333"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 ${
                        errors.phone ? 'border-rose-500' : 'border-slate-700'
                      }`}
                    />
                    {errors.phone && <p className="text-[10px] text-rose-400 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Business Name <span className="text-slate-500">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g. Royal Savanna Kitchen"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Subject / Service Needed <span className="text-amber-400">*</span>
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900 border text-xs text-white focus:outline-none focus:border-amber-400 ${
                      errors.subject ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  >
                    <option value="">-- Select Service Subject --</option>
                    <option value="Professional Flyer Design">Professional Flyer Design</option>
                    <option value="Photo Editing & Enhancement">Photo Editing & Enhancement</option>
                    <option value="Content & Business Marketing">Content & Business Marketing</option>
                    <option value="Full Digital Marketing Package">Full Digital Marketing Package</option>
                    <option value="Other Inquiries">Other Inquiries</option>
                  </select>
                  {errors.subject && <p className="text-[10px] text-rose-400 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Project Message <span className="text-amber-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project details, preferred colors, deadline, or requirements..."
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900 border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 resize-none ${
                      errors.message ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  ></textarea>
                  {errors.message && <p className="text-[10px] text-rose-400 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full gold-button py-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
