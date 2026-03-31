import { useAnalysisStore } from '../stores/analysisStore';
import { useState } from 'react';

const PROVIDERS = [
  { id: 'openai', label: 'OpenAI', models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo'] },
  { id: 'anthropic', label: 'Anthropic', models: ['claude-3-5-sonnet-20241022', 'claude-3-haiku-20240307'] },
  { id: 'ollama', label: 'Ollama (Local)', models: ['llama3.1:70b', 'llama3.1:8b', 'mistral:7b'] },
] as const;

export function Settings() {
  const { apiKey, llmProvider, llmModel, setApiKey, setLlmProvider, setLlmModel } = useAnalysisStore();
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentProvider = PROVIDERS.find((p) => p.id === llmProvider) ?? PROVIDERS[0];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="border-b border-[#1e2836] px-8 py-6 shrink-0">
        <h1 className="text-xl font-bold text-white">Settings</h1>
        <p className="text-sm text-[#7a8499] mt-1">Configure your AI provider and analysis preferences</p>
      </div>

      <div className="flex-1 px-8 py-6 max-w-2xl space-y-8">
        {/* Demo mode notice */}
        <div className="bg-[#4488ff10] border border-[#4488ff30] rounded-xl p-4 text-sm text-[#4488ff]">
          <div className="font-semibold mb-1">🎬 Demo Mode Active</div>
          <div className="text-[#7a8499]">
            ThirdEye currently runs with pre-built demo analysis so you can explore the full experience without an API key.
            Configure a real LLM provider below to analyze your own transcripts.
          </div>
        </div>

        {/* LLM Provider */}
        <div>
          <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">LLM Provider</h2>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {PROVIDERS.map((provider) => (
              <button
                key={provider.id}
                onClick={() => {
                  setLlmProvider(provider.id);
                  setLlmModel(provider.models[0]);
                }}
                className={`p-4 rounded-xl border text-left transition-all duration-150 ${
                  llmProvider === provider.id
                    ? 'border-[#4488ff] bg-[#4488ff15] text-white'
                    : 'border-[#1e2836] bg-[#141824] text-[#7a8499] hover:border-[#2a3545]'
                }`}
              >
                <div className="font-semibold text-sm">{provider.label}</div>
                <div className="text-xs mt-1 opacity-70">{provider.models[0]}</div>
              </button>
            ))}
          </div>

          {/* Model selector */}
          <div className="space-y-2">
            <label className="text-xs text-[#7a8499] uppercase tracking-wider font-medium">Model</label>
            <select
              value={llmModel}
              onChange={(e) => setLlmModel(e.target.value)}
              className="w-full bg-[#141824] border border-[#1e2836] rounded-lg px-3 py-2 text-sm text-[#c8d0dc] focus:outline-none focus:border-[#4488ff] transition-colors"
            >
              {currentProvider.models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* API Key */}
        {llmProvider !== 'ollama' && (
          <div>
            <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">API Key</h2>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={`Enter your ${currentProvider.label} API key`}
                className="w-full bg-[#141824] border border-[#1e2836] rounded-lg px-3 py-2 pr-10 text-sm text-[#c8d0dc] placeholder-[#3a4555] focus:outline-none focus:border-[#4488ff] transition-colors"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a8499] hover:text-[#c8d0dc] text-xs"
              >
                {showKey ? '🙈' : '👁️'}
              </button>
            </div>
            <p className="text-xs text-[#7a8499] mt-2">
              Your API key is stored locally in your browser and never sent to any server.
            </p>
          </div>
        )}

        {llmProvider === 'ollama' && (
          <div>
            <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Ollama Configuration</h2>
            <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 text-sm text-[#7a8499] space-y-2">
              <p>Ollama runs locally on your machine. Make sure:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Ollama is installed and running</li>
                <li>The selected model is pulled (<code className="text-[#44cc88]">ollama pull llama3.1:70b</code>)</li>
                <li>CORS is configured for browser access</li>
              </ul>
              <p className="text-xs mt-3">
                Recommended: <code className="text-[#cc8800]">llama3.1:70b</code> — smaller models miss subtle dynamics
              </p>
            </div>
          </div>
        )}

        {/* Analysis settings */}
        <div>
          <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Analysis Settings</h2>
          <div className="space-y-3">
            {[
              { label: 'Max transcript length', value: '50,000 words', note: 'Longer transcripts will be truncated' },
              { label: 'Analysis timeout', value: '5 minutes', note: 'Per analyst maximum response time' },
              { label: 'Parallel analysts', value: '6 simultaneous', note: 'Prediction analyst runs after others complete' },
            ].map(({ label, value, note }) => (
              <div key={label} className="flex items-center justify-between py-3 border-b border-[#1e2836]">
                <div>
                  <div className="text-sm text-[#c8d0dc]">{label}</div>
                  <div className="text-xs text-[#7a8499]">{note}</div>
                </div>
                <span className="text-sm text-[#4488ff] font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
            saved
              ? 'bg-[#44cc88] text-[#0c0c14]'
              : 'bg-[#4488ff] hover:bg-[#3377ee] text-white'
          }`}
        >
          {saved ? '✓ Settings Saved' : 'Save Settings'}
        </button>

        {/* About */}
        <div className="border-t border-[#1e2836] pt-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">👁️</span>
            <div>
              <div className="text-white font-bold">ThirdEye</div>
              <div className="text-xs text-[#7a8499]">Meeting Intelligence Platform · v1.0.0</div>
            </div>
          </div>
          <p className="text-xs text-[#7a8499]">
            Meetings are political theater. ThirdEye makes the invisible visible — revealing power hierarchies,
            hidden agendas, emotional trajectories, and what decisions were REALLY made.
          </p>
        </div>
      </div>
    </div>
  );
}
