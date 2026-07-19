import { createEl } from '../utils/dom';
import { buildTelLink, buildQuickSmsLink } from '../lib/contactLinks';

export function mountMobileContactBar(container: HTMLElement) {
  const html = `
    <div id="mobile-contact-bar" class="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-ink/95 backdrop-blur-md border-t border-white/10 safe-area-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.25)]">
      <div class="flex">
        <a href="${buildTelLink()}" class="mobile-cta flex-1 flex items-center justify-center gap-2 py-3.5 text-white font-semibold text-sm border-r border-white/10 active:bg-white/10 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 shrink-0">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          Call
        </a>
        <a href="${buildQuickSmsLink()}" class="mobile-cta flex-1 flex items-center justify-center gap-2 py-3.5 bg-accent text-white font-semibold text-sm active:bg-red-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 shrink-0">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
          Text Us
        </a>
      </div>
    </div>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);
}
