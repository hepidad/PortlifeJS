import { useState, useRef, useEffect } from 'preact/hooks';
import EventCard from './EventCard';
import Navigation from './Navigation';

export default function Timeline({ events, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timelineRef = useRef(null);
  const touchStart = useRef(null);

  const sortedEvents = [...events].sort((a, b) => {
    if (a.start_date && b.start_date) {
      const dateA = new Date(a.start_date.year, a.start_date.month - 1 || 0, a.start_date.day || 1);
      const dateB = new Date(b.start_date.year, b.start_date.month - 1 || 0, b.start_date.day || 1);
      return dateA - dateB;
    }
    return 0;
  });

  const nextEvent = () => setCurrentIndex(i => Math.min(i + 1, sortedEvents.length - 1));
  const prevEvent = () => setCurrentIndex(i => Math.max(i - 1, 0));
  const goToEvent = (index) => setCurrentIndex(index);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); nextEvent(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prevEvent(); }
    };
    const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
    const onTouchEnd = (e) => {
      if (touchStart.current === null) return;
      const diff = touchStart.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { diff > 0 ? nextEvent() : prevEvent(); }
      touchStart.current = null;
    };

    el.addEventListener('keydown', onKey);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    return () => {
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [sortedEvents.length]);

  return (
    <div class="portlife-timeline" ref={timelineRef} tabIndex="0" role="region" aria-label="Timeline" aria-roledescription="timeline">
      {title && (
        <div class="portlife-title-slide">
           <h1>{title.text ? title.text.headline : "Timeline"}</h1>
           <p>{title.text ? title.text.text : ""}</p>
        </div>
      )}
      
      <div class="portlife-viewport-wrapper">
        <button class="portlife-vp-btn prev" onClick={prevEvent} disabled={currentIndex === 0} aria-label="Previous event">&lsaquo;</button>
        <div class="portlife-viewport" aria-live="polite">
          <div 
            class="portlife-track" 
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {sortedEvents.map((event, index) => (
              <EventCard key={index} event={event} isActive={index === currentIndex} />
            ))}
          </div>
        </div>
        <button class="portlife-vp-btn next" onClick={nextEvent} disabled={currentIndex === sortedEvents.length - 1} aria-label="Next event">&rsaquo;</button>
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
