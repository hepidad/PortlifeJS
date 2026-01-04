import { useState, useEffect } from 'preact/hooks';
import Timeline from './components/Timeline';
import './style.css';

export default function App({ config }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (typeof config === 'string') {
      fetch(config)
        .then(res => res.json())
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

  return (
    <div class="portlife-container">
      <Timeline events={data.events} title={data.title} />
    </div>
  );
}
