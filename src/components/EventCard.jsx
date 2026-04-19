import DOMPurify from 'dompurify';

export default function EventCard({ event, isActive }) {
  const { start_date, text, media, background } = event;
  
  const formatDate = (date) => {
    if (!date) return '';
    return `${date.year}${date.month ? '-' + date.month : ''}${date.day ? '-' + date.day : ''}`;
  };

  const style = background ? { backgroundColor: background.color || '#fff', backgroundImage: background.url ? `url(${background.url})` : 'none' } : {};

  return (
    <div class={`portlife-slide ${isActive ? 'active' : ''}`} style={style} role="tabpanel" aria-hidden={!isActive}>
      <div class="portlife-content">
        <div class="portlife-media">
          {media && (
             <>
               {media.url && <img src={media.url} alt={media.caption || ''} />}
               {media.caption && <span class="caption">{media.caption}</span>}
             </>
          )}
        </div>
        <div class="portlife-text">
          <div class="portlife-date">{formatDate(start_date)}</div>
          <h2>{text?.headline}</h2>
          <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(text?.text || '') }} />
        </div>
      </div>
    </div>
  );
}
