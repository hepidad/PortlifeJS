import { useState, useRef, useEffect } from 'preact/hooks';
import EventCard from './EventCard';
import Navigation from './Navigation';

export default function Timeline({ events, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  // Sort events by date if they have dates
  const sortedEvents = [...events].sort((a, b) => {
    if (a.start_date && b.start_date) {
      const dateA = new Date(a.start_date.year, a.start_date.month - 1 || 0, a.start_date.day || 1);
      const dateB = new Date(b.start_date.year, b.start_date.month - 1 || 0, b.start_date.day || 1);
      return dateA - dateB;
    }
    return 0;
  });

  const nextEvent = () => {
    if (currentIndex < sortedEvents.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevEvent = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToEvent = (index) => {
    setCurrentIndex(index);
  }

  return (
    <div class="portlife-timeline">
      {title && (
        <div class="portlife-title-slide">
           <h1>{title.text ? title.text.headline : "Timeline"}</h1>
           <p>{title.text ? title.text.text : ""}</p>
        </div>
      )}
      
      <div class="portlife-viewport">
        <div 
          class="portlife-track" 
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {sortedEvents.map((event, index) => (
            <EventCard key={index} event={event} isActive={index === currentIndex} />
          ))}
        </div>
      </div>

      <Navigation 
        events={sortedEvents} 
        currentIndex={currentIndex} 
        onPrev={prevEvent} 
        onNext={nextEvent}
        onSelect={goToEvent}
      />
    </div>
  );
}
