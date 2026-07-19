import { createEl } from '../utils/dom';

export function createFilterBar(): HTMLElement {
  const container = createEl('div', { classes: ['filter-bar-container', 'mb-10'] });
  
  const html = `
    <div class="flex flex-col md:flex-row gap-6 md:gap-12 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-line/40">
      
      <div class="flex-1">
        <h4 class="text-xs font-bold uppercase tracking-widest text-slate mb-3">Filter by Destination</h4>
        <div class="flex flex-wrap gap-2" id="destination-filters">
          <!-- Filters injected via logic -->
        </div>
      </div>
      
      <div class="w-px bg-line/50 hidden md:block"></div>
      
      <div class="flex-1">
        <h4 class="text-xs font-bold uppercase tracking-widest text-slate mb-3">Filter by Type</h4>
        <div class="flex flex-wrap gap-2" id="type-filters">
          <!-- Filters injected via logic -->
        </div>
      </div>
      
    </div>
  `;
  
  container.innerHTML = html;
  return container;
}
