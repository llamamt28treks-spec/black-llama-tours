import type { Tour } from '../types/tour';
import { buildTelLink, buildTourSmsLink } from '../lib/contactLinks';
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
    <div class="p-5 sm:p-6 flex flex-col flex-grow">
      <div class="flex flex-wrap gap-2 mb-3">
        ${tour.destinations.map(d => `<span class="text-xs font-semibold text-glacier bg-glacier/10 px-2 py-1 rounded">${d}</span>`).join('')}
      </div>
      <h4 class="text-lg sm:text-xl font-display font-bold text-ink mb-2 line-clamp-2">${tour.title}</h4>
      <p class="text-slate text-sm mb-6 flex-grow line-clamp-3">${tour.description}</p>
      
      <div class="mt-auto flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 border-t border-line/50">
        <a href="${buildTourSmsLink(tour.title)}" class="btn-primary flex-1 text-sm py-3 shadow-none justify-center min-h-[44px]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 mr-1.5 shrink-0">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
          Text Inquiry
        </a>
        <a href="${buildTelLink()}" class="inline-flex items-center justify-center flex-1 text-sm font-semibold text-slate border border-line rounded py-3 hover:text-accent hover:border-accent transition-colors min-h-[44px]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 mr-1.5 shrink-0">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          Call
        </a>
      </div>
    </div>
  `;

  card.innerHTML = html;
  return card;
}
