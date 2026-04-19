import { render } from 'preact';
import App from './App';
import './style.css';

// The main class that users will interact with
class Portlife {
  constructor(elementId, configUrlOrObject, options = {}) {
    this.elementId = elementId;
    this.config = configUrlOrObject;
    this.theme = options.theme || 'dark';
    this.init();
  }

  init() {
    const el = document.getElementById(this.elementId);
    if (!el) {
      console.error(`Portlife: Element with id "${this.elementId}" not found.`);
      return;
    }

    render(<App config={this.config} theme={this.theme} />, el);
  }
}

// Expose globally if running in browser
if (typeof window !== 'undefined') {
  window.Portlife = Portlife;
}

export { Portlife };
export default Portlife;
