import { useEffect, useRef, useState } from 'react';
import { EXAMPLES } from '../data/properties.js';

export default function SearchBar({
  query,
  setQuery,
  onSearch,
  loading,
  apiKey,
  setApiKey,
}) {
  const [keyInput, setKeyInput] = useState(apiKey || '');
  const [listening, setListening] = useState(false);
  const recogRef = useRef(null);
  const saved = apiKey && apiKey.length > 10;

  useEffect(() => { setKeyInput(apiKey || ''); }, [apiKey]);

  const handleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Voice search needs Chrome or Edge. Please try those browsers!'); return; }
    if (listening) { recogRef.current?.stop(); setListening(false); return; }
    const r = new SR();
    r.lang = 'en-IN'; r.continuous = false; r.interimResults = true;
    r.onstart  = () => setListening(true);
    r.onresult = (ev) => {
      const t = Array.from(ev.results).map((x) => x[0].transcript).join('');
      setQuery(t);
      if (ev.results[ev.results.length - 1].isFinal) {
        setListening(false);
        setTimeout(() => onSearch(t), 300);
      }
    };
    r.onerror = () => setListening(false);
    r.onend   = () => setListening(false);
    recogRef.current = r;
    r.start();
  };

  return (
    <>
      <div className="api-key-banner">
        <span className="api-key-label">🔑 OpenRouter API Key:</span>
        <input
          className="api-key-input"
          type="password"
          placeholder="sk-or-v1-... (get free key at openrouter.ai)"
          value={keyInput}
          onChange={(ev) => setKeyInput(ev.target.value)}
        />
        <button
          className="api-key-save"
          onClick={() => {
            const v = keyInput.trim();
            setApiKey(v);
            try { localStorage.setItem('or_key_360g', v); } catch {}
          }}
        >
          {saved ? '✓ Saved' : 'Save'}
        </button>
        <span className="api-key-note">
          Free key · No credit card · Used only in your browser · 200 requests/day
        </span>
      </div>

      <div className="search-wrap">
        <textarea
          className="search-input"
          placeholder="Describe your dream home… e.g. '3BHK near a good school with sunlight under ₹1Cr'"
          value={query}
          onChange={(ev) => setQuery(ev.target.value)}
          onKeyDown={(ev) => {
            if (ev.key === 'Enter' && !ev.shiftKey) {
              ev.preventDefault();
              onSearch(query);
            }
          }}
        />
        <div className="search-actions">
          <button
            className={`btn-voice ${listening ? 'listening' : ''}`}
            onClick={handleVoice}
            title="Voice search"
          >
            🎤
          </button>
          <button
            className="btn-search"
            onClick={() => onSearch(query)}
            disabled={loading || !query.trim()}
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </div>

      {listening && <div className="voice-indicator">Listening… speak now</div>}

      <div className="example-pills">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            className="pill"
            onClick={() => { setQuery(ex); onSearch(ex); }}
          >
            {ex}
          </button>
        ))}
      </div>
    </>
  );
}