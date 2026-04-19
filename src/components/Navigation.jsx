export default function Navigation({ events, currentIndex, onPrev, onNext, onSelect }) {
  return (
    <nav class="portlife-navigation" aria-label="Timeline navigation">
      <button onClick={onPrev} disabled={currentIndex === 0} class="nav-btn prev" aria-label="Previous event">
        &larr;
      </button>
      
      <div class="portlife-markers" role="tablist" aria-label="Timeline events">
        {events.map((event, index) => (
          <button 
            key={index}
            class={`marker ${index === currentIndex ? 'active' : ''}`}
            onClick={() => onSelect(index)}
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`${event.text?.headline || 'Event'}, ${event.start_date?.year || ''}`}
          >
            <span class="marker-dot"></span>
            <span class="marker-year">{event.start_date?.year}</span>
          </button>
        ))}
      </div>

      <button onClick={onNext} disabled={currentIndex === events.length - 1} class="nav-btn next" aria-label="Next event">
        &rarr;
      </button>
    </nav>
  );
}
