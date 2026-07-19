/**
 * Query Selector helper
 */
export function qs<T extends HTMLElement>(selector: string, parent: Document | HTMLElement = document): T | null {
  return parent.querySelector<T>(selector);
}

/**
 * Query Selector All helper
 */
export function qsa<T extends HTMLElement>(selector: string, parent: Document | HTMLElement = document): NodeListOf<T> {
  return parent.querySelectorAll<T>(selector);
}

/**
 * Creates an element with optional classes and attributes
 */
export function createEl<T extends HTMLElement>(
  tag: string,
  options?: { classes?: string[], attributes?: Record<string, string>, innerHTML?: string }
): T {
  const el = document.createElement(tag) as T;
  
  if (options?.classes) {
    el.classList.add(...options.classes);
  }
  
  if (options?.attributes) {
    for (const [key, value] of Object.entries(options.attributes)) {
      el.setAttribute(key, value);
    }
  }
  
  if (options?.innerHTML) {
    el.innerHTML = options.innerHTML;
  }
  
  return el;
}
