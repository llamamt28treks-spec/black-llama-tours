import type { Tour } from '../types/tour';
import { buildTelLink } from '../lib/contactLinks';
import { createEl } from '../utils/dom';

export function createTourCard(tour: Tour): HTMLElement {
  const card = createEl('div', {
    classes: ['tour-card', 'bg-surface', 'rounded-2xl', 'overflow-hidden', 'shadow-md', 'hover:shadow-xl', 'transition-all', 'duration-300', 'flex', 'flex-col', 'h-full', 'border', 'border-line/40', 'group'],
    attributes: {
      'data-destinations': tour.destinations.join(','),
      'data-types': tour.types.join(','),
    }
  });

  const html = `
    <div class="relative aspect-[4/3] overflow-hidden">
      <img src="${tour.imagePath}" alt="${tour.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
      <div class="absolute top-4 left-4 bg-ink/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
        ${tour.duration}
      </div>
    </div>
    <div class="p-6 flex flex-col flex-grow">
      <div class="flex flex-wrap gap-2 mb-3">
        ${tour.destinations.map(d => `<span class="text-xs font-semibold text-glacier bg-glacier/10 px-2 py-1 rounded">${d}</span>`).join('')}
      </div>
      <h4 class="text-xl font-display font-bold text-ink mb-2 line-clamp-2">${tour.title}</h4>
      <p class="text-slate text-sm mb-6 flex-grow line-clamp-3">${tour.description}</p>
      
      <div class="mt-auto flex justify-between items-center pt-4 border-t border-line/50">
        <a href="${buildTelLink()}" class="text-accent font-bold text-sm flex items-center hover:text-red-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 mr-1">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          Inquire Now
        </a>
      </div>
    </div>
  `;

  card.innerHTML = html;
  return card;
}
