import { render } from 'preact';
import App from './App';
import './style.css';

// The main class that users will interact with
class Portlife {
  constructor(elementId, configUrlOrObject) {
    this.elementId = elementId;
    this.config = configUrlOrObject;
    this.init();
  }

  init() {
    const el = document.getElementById(this.elementId);
    if (!el) {
      console.error(`Portlife: Element with id "${this.elementId}" not found.`);
      return;
    }

    render(<App config={this.config} />, el);
  }
}

// Expose globally if running in browser
if (typeof window !== 'undefined') {
  window.Portlife = Portlife;
}

export { Portlife };
export default Portlife;
