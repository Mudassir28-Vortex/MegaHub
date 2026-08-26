import React, { useState } from 'react';
import { X, Sliders, MessageSquare, Database, Info, Trash2, Download, Save, Check } from 'lucide-react';
import { useChat } from '../context/ChatContext';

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
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(chats, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `megahub_ai_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Full chat backup exported successfully', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-2xl rounded-2xl glass-modal shadow-2xl overflow-hidden border border-dark-border flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-dark-border/80 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <span>MegaHub AI Settings</span>
          </h2>
          <button
            onClick={() => setSettingsOpen(false)}
            className="p-1.5 rounded-xl hover:bg-dark-hover text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body with Sidebar Tabs */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Tab Nav */}
          <div className="w-full md:w-48 bg-dark-sidebar/60 border-b md:border-b-0 md:border-r border-dark-border/80 p-2 flex md:flex-col space-x-1 md:space-x-0 md:space-y-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium w-full text-left transition-colors ${
                activeTab === 'general' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:bg-dark-hover'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>General</span>
            </button>

            <button
              onClick={() => setActiveTab('model')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium w-full text-left transition-colors ${
                activeTab === 'model' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:bg-dark-hover'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Model Tuning</span>
            </button>

            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium w-full text-left transition-colors ${
                activeTab === 'data' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:bg-dark-hover'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Data & Privacy</span>
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium w-full text-left transition-colors ${
                activeTab === 'about' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:bg-dark-hover'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>About</span>
            </button>
          </div>

          {/* Right Tab Content */}
          <div className="flex-1 p-6 overflow-y-auto space-y-5 text-sm">
            {activeTab === 'general' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Custom System Instructions / Persona
                  </label>
                  <textarea
                    rows={4}
                    value={formData.systemPrompt}
                    onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
                    placeholder="Instructions for how MegaHub AI should behave..."
                    className="w-full p-3 rounded-xl bg-dark-card border border-dark-border text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Provide instructions to customize responses (e.g. "Be concise", "Explain in simple terms").
                  </p>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-dark-card border border-dark-border">
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">Stream AI Token Responses</span>
                    <span className="text-[11px] text-slate-500">Show text as it is generated in real time</span>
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
                    <label className="text-xs font-semibold text-slate-300">Temperature (Creativity)</label>
                    <span className="text-xs font-mono text-cyan-400">{formData.temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={formData.temperature}
                    onChange={(e) => setFormData({ ...formData, temperature: parseFloat(e.target.value) })}
                    className="w-full accent-cyan-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>0.0 (Precise / Code)</span>
                    <span>1.0 (Creative / Writing)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-slate-300">Max Tokens Output Limit</label>
                    <span className="text-xs font-mono text-cyan-400">{formData.maxTokens}</span>
                  </div>
                  <input
                    type="range"
                    min="512"
                    max="8192"
                    step="256"
                    value={formData.maxTokens}
                    onChange={(e) => setFormData({ ...formData, maxTokens: parseInt(e.target.value) })}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-dark-card border border-dark-border space-y-3">
                  <h3 className="text-xs font-semibold text-slate-200">Backup & Export</h3>
                  <p className="text-xs text-slate-400">
                    Export all conversation threads to JSON format for offline backup.
                  </p>
                  <button
                    onClick={handleExportJSON}
                    className="px-3.5 py-2 rounded-xl bg-dark-border hover:bg-dark-hover text-slate-200 text-xs font-medium flex items-center space-x-2 border border-dark-border"
                  >
                    <Download className="w-4 h-4 text-cyan-400" />
                    <span>Export All Data (JSON)</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-3">
                  <h3 className="text-xs font-semibold text-rose-300">Danger Zone</h3>
                  <p className="text-xs text-rose-200/80">
                    Permanently remove all chat history stored in your browser LocalStorage.
                  </p>
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete all chat history?')) {
                        clearAllChats();
                        setSettingsOpen(false);
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-medium flex items-center space-x-2 border border-rose-500/40"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Clear All Conversations</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
                <div className="p-4 rounded-xl bg-dark-card border border-dark-border space-y-2">
                  <h3 className="font-bold text-sm text-cyan-400">MegaHub AI Workspace</h3>
                  <p className="text-slate-400">
                    Version 1.0.0 Pro • Built with React 18, Vite, and Tailwind CSS.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-dark-card border border-dark-border space-y-2">
                  <h4 className="font-semibold text-slate-200">🚀 Ready for Gemini API Integration</h4>
                  <p className="text-slate-400">
                    This front-end UI features a decoupled streaming architecture. In step 2, you can securely connect Google Gemini 3.6 Pro via an environment API key without modifying UI logic.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-dark-border/80 bg-dark-bg/60 flex items-center justify-end space-x-3">
          <button
            onClick={() => setSettingsOpen(false)}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-dark-hover"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs flex items-center space-x-1.5 shadow-lg shadow-cyan-500/20"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};
