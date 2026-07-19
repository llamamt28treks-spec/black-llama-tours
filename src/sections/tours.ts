import { createEl, qs } from '../utils/dom';
import { tours } from '../data/tours';
import { createTourCard } from '../components/tourCard';
import { createFilterBar } from '../components/filterBar';
import gsap from 'gsap';

export function mountTours(container: HTMLElement) {
  const html = `
    <section id="tours" class="py-16 sm:py-24 bg-snow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div class="text-center mb-16 tours-header">
          <h2 class="text-accent font-bold tracking-widest uppercase text-sm mb-4">Discover Nepal</h2>
          <h3 class="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-ink">Curated Experiences</h3>
        </div>
        
        <div id="filter-container"></div>
        
        <div id="tours-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Tour cards injected here -->
        </div>
        
        <div id="no-results" class="hidden text-center py-16">
          <p class="text-lg text-slate">No tours found matching your selected filters. Try broadening your search.</p>
        </div>
      </div>
    </section>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);

  const filterContainer = qs('#filter-container', container);
  if (filterContainer) {
    filterContainer.appendChild(createFilterBar());
  }

  const grid = qs('#tours-grid', container);
  const noResults = qs('#no-results', container);
  if (!grid || !noResults) return;

  // Initial render
  tours.forEach(tour => {
    grid.appendChild(createTourCard(tour));
  });

  setupFiltering(container);
}

function setupFiltering(container: HTMLElement) {
  const destContainer = qs('#destination-filters', container);
  const typeContainer = qs('#type-filters', container);
  const grid = qs('#tours-grid', container);
  const noResults = qs('#no-results', container);
  
  if (!destContainer || !typeContainer || !grid || !noResults) return;

  // Extract unique destinations and types
  const destinations = Array.from(new Set(tours.flatMap(t => t.destinations))).sort();
  const types = Array.from(new Set(tours.flatMap(t => t.types))).sort();

  let activeDestinations = new Set<string>();
  let activeTypes = new Set<string>();

  // Render filter buttons
  const createBtn = (val: string, type: 'dest' | 'type') => {
    const btn = createEl('button', {
      classes: ['filter-btn', 'px-4', 'py-1.5', 'rounded-full', 'text-sm', 'font-medium', 'border', 'border-line', 'text-slate', 'transition-colors', 'hover:border-ink', 'hover:text-ink', 'focus:outline-none'],
      innerHTML: val,
    });
    
    btn.addEventListener('click', () => {
      const activeSet = type === 'dest' ? activeDestinations : activeTypes;
      
      if (activeSet.has(val)) {
        activeSet.delete(val);
        btn.classList.remove('bg-ink', 'text-white', 'border-ink');
        btn.classList.add('border-line', 'text-slate');
      } else {
        activeSet.add(val);
        btn.classList.add('bg-ink', 'text-white', 'border-ink');
        btn.classList.remove('border-line', 'text-slate');
      }
      
      applyFilters();
    });
    return btn;
  };

  destinations.forEach(d => destContainer.appendChild(createBtn(d, 'dest')));
  types.forEach(t => typeContainer.appendChild(createBtn(t, 'type')));

  function applyFilters() {
    const cards = Array.from(grid!.children) as HTMLElement[];
    let visibleCount = 0;
    
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    cards.forEach(card => {
      const cardDests = card.getAttribute('data-destinations')?.split(',') || [];
      const cardTypes = card.getAttribute('data-types')?.split(',') || [];
      
      const destMatch = activeDestinations.size === 0 || Array.from(activeDestinations).some(d => cardDests.includes(d));
      const typeMatch = activeTypes.size === 0 || Array.from(activeTypes).some(t => cardTypes.includes(t));
      
      if (destMatch && typeMatch) {
        if (card.style.display === 'none') {
          card.style.display = 'flex';
          if (!isReducedMotion) {
            gsap.fromTo(card, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' });
          }
        }
        visibleCount++;
      } else {
        if (card.style.display !== 'none') {
          if (!isReducedMotion) {
            gsap.to(card, { opacity: 0, scale: 0.95, duration: 0.2, ease: 'power2.in', onComplete: () => card.style.display = 'none' });
          } else {
            card.style.display = 'none';
          }
        }
      }
    });

    setTimeout(() => {
      if (visibleCount === 0) {
        noResults!.classList.remove('hidden');
      } else {
        noResults!.classList.add('hidden');
      }
    }, isReducedMotion ? 0 : 200);
  }
}
