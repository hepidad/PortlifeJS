import { useState, useEffect } from 'preact/hooks';
import yaml from 'js-yaml';
import Timeline from './components/Timeline';
import './style.css';

function isYaml(url, contentType) {
  if (contentType && (contentType.includes('yaml') || contentType.includes('yml'))) return true;
  return /\.ya?ml(\?.*)?$/i.test(url);
}

function parseResponse(res, url) {
  const contentType = res.headers.get('content-type') || '';
  if (isYaml(url, contentType)) {
    return res.text().then(text => yaml.load(text));
  }
  return res.json();
}

export default function App({ config, theme: initialTheme }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(initialTheme || 'dark');

  useEffect(() => {
    if (typeof config === 'string') {
      fetch(config)
        .then(res => parseResponse(res, config))
        .then(data => {
          setData(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Portlife: Error fetching config", err);
          setError("Failed to load timeline configuration.");
          setLoading(false);
        });
    } else {
      setData(config);
      setLoading(false);
    }
  }, [config]);

  if (loading) {
    return <div class="portlife-loading">Loading Timeline...</div>;
  }

  if (error) {
    return <div class="portlife-error">{error}</div>;
  }

  if (!data || !data.events) {
    return <div class="portlife-error">Invalid configuration: No events found.</div>;
  }

  const isDark = theme === 'dark';

  return (
    <div class={`portlife-container ${isDark ? 'portlife-dark' : 'portlife-light'}`}>
      <button
        class="portlife-theme-toggle"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
      <Timeline events={data.events} title={data.title} />
    </div>
  );
}
