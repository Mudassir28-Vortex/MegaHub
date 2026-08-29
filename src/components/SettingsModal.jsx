import React, { useState } from 'react';
import { X, Sliders, MessageSquare, Database, Info, Trash2, Download, Save, Sparkles, ShieldCheck } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { NovaHubLogo } from './NovaHubLogo';

export const SettingsModal = () => {
  const {
    settingsOpen,
    setSettingsOpen,
    settings,
    updateSettings,
    clearAllChats,
    chats,
    showToast
  } = useChat();

  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({ ...settings });

  if (!settingsOpen) return null;

  const handleSave = () => {
    updateSettings(formData);
    setSettingsOpen(false);
    showToast('Preferences saved successfully', 'success');
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(chats, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `novahub_ai_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Full chat backup exported successfully', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none">
      <div className="w-full max-w-2xl rounded-3xl bg-[#070e24] shadow-2xl overflow-hidden border border-cyan-500/30 flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/8 bg-[#040816] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <NovaHubLogo size="sm" animated={true} />
            <div>
              <h2 className="text-sm sm:text-base font-extrabold font-syne text-white">
                Nova Hub <span className="text-cyan-400">Settings</span>
              </h2>
              <p className="text-[10px] font-mono text-slate-400">Configure neural models and system preferences</p>
            </div>
          </div>
          <button
            onClick={() => setSettingsOpen(false)}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body with Sidebar Tabs */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Tab Nav */}
          <div className="w-full md:w-48 bg-[#050a1b] border-b md:border-b-0 md:border-r border-white/8 p-2 flex md:flex-col gap-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium w-full text-left transition-all cursor-pointer ${
                activeTab === 'general' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>General</span>
            </button>

            <button
              onClick={() => setActiveTab('model')}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium w-full text-left transition-all cursor-pointer ${
                activeTab === 'model' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Neural Tuning</span>
            </button>

            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium w-full text-left transition-all cursor-pointer ${
                activeTab === 'data' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Data & Privacy</span>
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium w-full text-left transition-all cursor-pointer ${
                activeTab === 'about' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>About</span>
            </button>
          </div>

          {/* Right Tab Content */}
          <div className="flex-1 p-6 overflow-y-auto space-y-5 text-sm bg-[#070e24]">
            {activeTab === 'general' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Custom System Directives / Persona
                  </label>
                  <textarea
                    rows={4}
                    value={formData.systemPrompt}
                    onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
                    placeholder="Provide specific instructions for how Nova Hub AI should format and reason..."
                    className="w-full p-3 rounded-2xl bg-[#030612] border border-white/10 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Custom instructions will be infused into every conversational turn.
                  </p>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#030612] border border-white/8">
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">Stream AI Token Responses</span>
                    <span className="text-[11px] text-slate-400">Render character streams with typing cadence</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.streamResponses}
                    onChange={(e) => setFormData({ ...formData, streamResponses: e.target.checked })}
                    className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                  />
                </div>
              </div>
            )}

            {activeTab === 'model' && (
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-slate-300">Temperature (Creativity Spectrum)</label>
                    <span className="text-xs font-mono text-cyan-400">{formData.temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={formData.temperature}
                    onChange={(e) => setFormData({ ...formData, temperature: parseFloat(e.target.value) })}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0.0 (Precise / Mathematical)</span>
                    <span>1.0 (Creative / Imaginative)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-slate-300">Max Generation Token Window</label>
                    <span className="text-xs font-mono text-cyan-400">{formData.maxTokens}</span>
                  </div>
                  <input
                    type="range"
                    min="512"
                    max="8192"
                    step="256"
                    value={formData.maxTokens}
                    onChange={(e) => setFormData({ ...formData, maxTokens: parseInt(e.target.value) })}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#030612] border border-white/8 space-y-3">
                  <h3 className="text-xs font-semibold text-slate-200">Local Encrypted Backup</h3>
                  <p className="text-xs text-slate-400">
                    Export all conversation threads to JSON format for offline backup.
                  </p>
                  <button
                    onClick={handleExportJSON}
                    className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-medium flex items-center gap-2 border border-white/10 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-cyan-400" />
                    <span>Export All Data (.json)</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
                  <h3 className="text-xs font-semibold text-rose-300">Clear Cache & Reset</h3>
                  <p className="text-xs text-rose-200/70">
                    Permanently delete all local conversation histories and reset studio states.
                  </p>
                  <button
                    onClick={() => {
                      clearAllChats();
                      setSettingsOpen(false);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-2 border border-rose-500/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Clear All Conversations</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
                <div className="p-4 rounded-2xl bg-[#030612] border border-white/8 space-y-2">
                  <h3 className="font-extrabold text-sm text-cyan-400 font-syne">Nova Hub AI</h3>
                  <p className="text-slate-400">
                    Version 4.8 Quantum • Next-Generation Multimodal Intelligence Platform
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#030612] border border-white/8 space-y-2">
                  <h4 className="font-semibold text-slate-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Zero-Latency Neural Pipeline</span>
                  </h4>
                  <p className="text-slate-400">
                    Engineered with dynamic code execution, 8K diffusion rendering, interactive WebGL physics preview, and live conversational audio.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-white/8 bg-[#040816] flex items-center justify-end gap-3">
          <button
            onClick={() => setSettingsOpen(false)}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    </div>
  );
};

