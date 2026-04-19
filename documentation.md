# PortlifeJS Documentation

## Overview

PortlifeJS is a lightweight, interactive timeline library for the web. Built with Preact and Vite, it renders a horizontal slide-based timeline from JSON or YAML data.

**Key features:**
- JSON and YAML data sources
- Dark and light themes with built-in toggle
- Keyboard and touch/swipe navigation
- Accessible (ARIA attributes, screen reader support)
- XSS-safe HTML rendering via DOMPurify
- Responsive design
- Zero-config — works with a single line of JavaScript

---

## Installation

### CDN / Script Tag

```html
<link rel="stylesheet" href="https://your-cdn.com/portlife/style.css">
<script src="https://your-cdn.com/portlife/portlife.umd.js"></script>
```

### npm

```bash
npm install portlife-js
```

```javascript
import { Portlife } from 'portlife-js';
import 'portlife-js/style.css';
```

---

## Quick Start

```html
<div id="timeline" style="width: 100%; height: 600px;"></div>

<script>
  new Portlife('timeline', 'timeline.yaml');
</script>
```

That's it. PortlifeJS auto-detects the data format from the file extension.

---

## API

### Constructor

```javascript
new Portlife(elementId, dataSource, options?)
```

| Parameter | Type | Description |
|---|---|---|
| `elementId` | `string` | ID of the container element |
| `dataSource` | `string` or `object` | URL to a JSON/YAML file, or a data object |
| `options` | `object` | Optional configuration |

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `theme` | `'dark'` \| `'light'` | `'dark'` | Initial theme. Users can toggle at runtime via the built-in ☀️/🌙 button. |

### Examples

```javascript
// Load from YAML file
new Portlife('timeline', '/data/timeline.yaml');

// Load from JSON file
new Portlife('timeline', '/data/timeline.json');

// Load from API endpoint
new Portlife('timeline', '/api/timeline');

// Pass data directly
new Portlife('timeline', { title: {...}, events: [...] });

// Start in light mode
new Portlife('timeline', 'timeline.yaml', { theme: 'light' });
```

---

## Data Format

The data structure is the same for both JSON and YAML.

### Structure

| Field | Required | Description |
|---|---|---|
| `title` | No | Title slide shown above the timeline |
| `title.text.headline` | — | Title heading |
| `title.text.text` | — | Title subtitle |
| `events` | **Yes** | Array of event objects |

### Event Object

| Field | Required | Description |
|---|---|---|
| `start_date` | No | Date object with `year`, `month`, `day` fields |
| `text.headline` | Yes | Event title |
| `text.text` | No | Event body (HTML allowed, sanitized automatically) |
| `media.url` | No | Image URL |
| `media.caption` | No | Image caption |
| `background.color` | No | Slide background color |
| `background.url` | No | Slide background image URL |

### JSON Example

```json
{
  "title": {
    "text": {
      "headline": "My Timeline",
      "text": "A journey through time."
    }
  },
  "events": [
    {
      "start_date": { "year": "2020", "month": "03" },
      "text": {
        "headline": "Event Title",
        "text": "<p>Description with <strong>HTML</strong> support.</p>"
      },
      "media": {
        "url": "https://example.com/photo.jpg",
        "caption": "Photo caption"
      },
      "background": {
        "color": "#f0f0f0"
      }
    }
  ]
}
```

### YAML Example

```yaml
title:
  text:
    headline: My Timeline
    text: A journey through time.
events:
  - start_date:
      year: "2020"
      month: "03"
    text:
      headline: Event Title
      text: "<p>Description with <strong>HTML</strong> support.</p>"
    media:
      url: https://example.com/photo.jpg
      caption: Photo caption
    background:
      color: "#f0f0f0"
```

---

## Data Source Detection

PortlifeJS auto-detects the format when loading from a URL:

| Condition | Parsed as |
|---|---|
| URL ends in `.yaml` or `.yml` | YAML |
| Response `Content-Type` contains `yaml` or `yml` | YAML |
| Everything else | JSON |

When passing a JavaScript object directly, no parsing is needed.

---

## Themes

PortlifeJS ships with two themes: **dark** (default) and **light**.

- Set the initial theme via `options.theme`
- Users can switch at runtime using the ☀️/🌙 button in the top-right corner
- Each timeline instance manages its own theme independently

### CSS Custom Properties

You can override theme variables to customize colors:

```css
/* Override dark theme */
.portlife-dark {
  --portlife-bg: #1a1a2e;
  --portlife-accent: #e94560;
}

/* Override light theme */
.portlife-light {
  --portlife-bg: #ffffff;
  --portlife-accent: #0066cc;
}
```

**Available variables:**

| Variable | Description |
|---|---|
| `--portlife-bg` | Main background |
| `--portlife-surface` | Card/nav background |
| `--portlife-text` | Primary text color |
| `--portlife-text-muted` | Secondary text color |
| `--portlife-accent` | Accent color (buttons, markers, dates) |
| `--portlife-accent-glow` | Accent glow for hover/active states |
| `--portlife-border` | Border color |
| `--portlife-card-bg` | Content card background |
| `--portlife-marker-year` | Year label color in navigation |
| `--portlife-marker-year-active` | Active year label color |

---

## Navigation

Users can navigate the timeline in multiple ways:

| Method | Action |
|---|---|
| **Arrow keys** | Left/Right or Up/Down to move between slides |
| **Touch swipe** | Swipe left/right on mobile (50px threshold) |
| **Viewport buttons** | `‹` / `›` buttons on left/right of the slide area |
| **Bottom nav buttons** | `←` / `→` buttons in the navigation bar |
| **Marker dots** | Click any dot in the bottom navigation to jump to that event |

The timeline container must be focused for keyboard navigation to work (click it or tab to it).

---

## Accessibility

PortlifeJS includes the following accessibility features:

- `role="region"` and `aria-roledescription="timeline"` on the timeline container
- `role="tabpanel"` and `aria-hidden` on slides
- `role="tablist"` and `role="tab"` with `aria-selected` on navigation markers
- `aria-label` on all buttons (prev, next, theme toggle, markers)
- `aria-live="polite"` on the viewport for screen reader announcements
- Visible `focus-visible` outlines on all interactive elements
- Semantic `<nav>` element for the navigation bar

---

## Security

Event body text (`text.text`) supports HTML for rich content. All HTML is sanitized with [DOMPurify](https://github.com/cure53/DOMPurify) before rendering, stripping any `<script>` tags, event handlers, or other XSS vectors.

This is safe even when loading data from untrusted sources.

---

## Backend Integration

### Flask

```python
from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/api/timeline')
def timeline():
    return jsonify({
        "title": {"text": {"headline": "My Timeline"}},
        "events": [...]
    })
```

```javascript
new Portlife('timeline', '/api/timeline');
```

### Static Files

Serve `.json` or `.yaml` files from any static file server:

```javascript
new Portlife('timeline', '/data/timeline.yaml');
```

---

## Browser Support

PortlifeJS works in all modern browsers that support:
- ES6+
- CSS Custom Properties
- `backdrop-filter` (graceful degradation without it)
- `fetch` API

---

## Bundle Size

| File | Size | Gzipped |
|---|---|---|
| `portlife.umd.js` | ~81 kB | ~29 kB |
| `portlife.es.js` | ~108 kB | ~32 kB |
| `style.css` | ~7 kB | ~2 kB |

Preact, js-yaml, and DOMPurify are bundled — no external dependencies for consumers.

---

## Development

```bash
git clone https://github.com/hepidad/PortlifeJS.git
cd PortlifeJS
npm install
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

### Project Structure

```
src/
├── index.jsx              Entry point & Portlife class
├── App.jsx                Root component (data loading, theme state)
├── style.css              All styles (dark/light themes)
└── components/
    ├── Timeline.jsx       Layout, sorting, keyboard/touch nav
    ├── EventCard.jsx      Individual slide (media + text)
    └── Navigation.jsx     Bottom nav bar with markers
```

---

## License

MIT — Irwan Kautsar
