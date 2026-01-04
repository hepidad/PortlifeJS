export default function Navigation({ events, currentIndex, onPrev, onNext, onSelect }) {
  return (
    <div class="portlife-navigation">
      <button onClick={onPrev} disabled={currentIndex === 0} class="nav-btn prev">
        &larr;
      </button>
      
      <div class="portlife-markers">
        {events.map((event, index) => (
          <div 
            key={index}
            class={`marker ${index === currentIndex ? 'active' : ''}`}
            onClick={() => onSelect(index)}
            title={event.text.headline}
          >
            <span class="marker-dot"></span>
            <span class="marker-year">{event.start_date?.year}</span>
          </div>
        ))}
      </div>

      <button onClick={onNext} disabled={currentIndex === events.length - 1} class="nav-btn next">
        &rarr;
      </button>
    </div>
  );
}
