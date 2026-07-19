import { createEl } from '../utils/dom';
import { buildTelLink, buildSmsLink } from '../lib/contactLinks';

export function mountFloatingContactButtons(container: HTMLElement) {
  const html = `
    <div id="floating-contact" class="fixed bottom-6 right-6 z-50 flex flex-col gap-3 translate-y-32 opacity-0 transition-all duration-500 ease-out pointer-events-none">
      
      <a href="${buildTelLink()}" class="pointer-events-auto w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 hover:scale-110 transition-all duration-300 group relative" aria-label="Call Us">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
        <span class="absolute right-full mr-4 bg-ink text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Call Now</span>
      </a>
      
      <a href="${buildSmsLink()}" class="pointer-events-auto w-14 h-14 bg-ink text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 hover:scale-110 transition-all duration-300 group relative" aria-label="SMS Us">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
        <span class="absolute right-full mr-4 bg-ink text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Send SMS</span>
      </a>
      
    </div>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);

  // Show/Hide logic on scroll
  const floatingBtn = document.getElementById('floating-contact');
  if (floatingBtn) {
    window.addEventListener('scroll', () => {
      // Show after scrolling down 500px
      if (window.scrollY > 500) {
        floatingBtn.classList.remove('translate-y-32', 'opacity-0');
      } else {
        floatingBtn.classList.add('translate-y-32', 'opacity-0');
      }
    });
  }
}
