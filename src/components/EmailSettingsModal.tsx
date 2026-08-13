import React, { useState, useEffect } from 'react';
import { X, Key, Shield, Info, Check, Save } from 'lucide-react';
import { EmailJSSettings } from '../types';

interface EmailSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: EmailJSSettings) => void;
  currentSettings: EmailJSSettings;
}

export const EmailSettingsModal: React.FC<EmailSettingsModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentSettings
}) => {
  const [web3FormsAccessKey, setWeb3FormsAccessKey] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [templateId, setTemplateId] = useState('');
  const [activeTab, setActiveTab] = useState<'web3forms' | 'emailjs'>('web3forms');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setWeb3FormsAccessKey(currentSettings.web3FormsAccessKey || '');
    setPublicKey(currentSettings.publicKey || '');
    setServiceId(currentSettings.serviceId || '');
    setTemplateId(currentSettings.templateId || '');
  }, [currentSettings, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      web3FormsAccessKey: web3FormsAccessKey.trim(),
      publicKey: publicKey.trim(),
      serviceId: serviceId.trim(),
      templateId: templateId.trim(),
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
      <div className="glass-card-blue max-w-lg w-full rounded-3xl border border-blue-500/40 p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white font-heading">
              Email Dispatch Service Settings
            </h3>
            <p className="text-xs text-slate-300">
              Configure Web3Forms or EmailJS to receive website leads in your inbox.
            </p>
          </div>
        </div>

        {/* Service Switcher Tabs */}
        <div className="flex rounded-xl bg-slate-900/90 p-1 border border-slate-800 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('web3forms')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'web3forms'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Web3Forms (Recommended)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('emailjs')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'emailjs'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            EmailJS
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === 'web3forms' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>How to use Web3Forms Access Key:</span>
                </div>
                <ol className="list-decimal list-inside text-[11px] text-slate-300 space-y-1">
                  <li>Visit <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline font-bold">web3forms.com</a></li>
                  <li>Enter your email: <strong className="text-white">wuninmizayd@gmail.com</strong></li>
                  <li>Check your inbox and copy your free <strong className="text-amber-400">Access Key</strong></li>
                  <li>Paste the access key below and save!</li>
                </ol>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Web3Forms Access Key
                </label>
                <input
                  type="text"
                  value={web3FormsAccessKey}
                  onChange={(e) => setWeb3FormsAccessKey(e.target.value)}
                  placeholder="e.g. xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Submissions will go straight to your email without any server configuration.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>How to get your free EmailJS Keys:</span>
                </div>
                <ol className="list-decimal list-inside text-[11px] text-slate-300 space-y-1">
                  <li>Create a free account at <strong className="text-white">emailjs.com</strong></li>
                  <li>Add an Email Service (e.g., Gmail) to get your <strong className="text-amber-400">Service ID</strong></li>
                  <li>Create an Email Template to get your <strong className="text-amber-400">Template ID</strong></li>
                  <li>Copy your <strong className="text-amber-400">Public Key</strong> from Account Settings</li>
                </ol>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  EmailJS Public Key
                </label>
                <input
                  type="text"
                  value={publicKey}
                  onChange={(e) => setPublicKey(e.target.value)}
                  placeholder="e.g. YOUR_PUBLIC_KEY"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  EmailJS Service ID
                </label>
                <input
                  type="text"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  placeholder="e.g. service_xxxxxxx"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  EmailJS Template ID
                </label>
                <input
                  type="text"
                  value={templateId}
                  onChange={(e) => setTemplateId(e.target.value)}
                  placeholder="e.g. template_xxxxxxx"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>
            </div>
          )}

          <div className="pt-4 flex items-center justify-between border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="gold-button px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
            >
              {savedSuccess ? <Check className="w-4 h-4 text-emerald-950" /> : <Save className="w-4 h-4" />}
              <span>{savedSuccess ? 'Settings Saved!' : 'Save Credentials'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
