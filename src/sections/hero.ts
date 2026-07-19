import { buildTelLink, buildSmsLink } from '../lib/contactLinks';
import { createEl } from '../utils/dom';

export function mountHero(container: HTMLElement) {
  const html = `
    <section id="hero" class="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      <!-- Background Image with Parallax setup class -->
      <div class="absolute inset-0 z-0">
        <img 
          src="/assets/images/hero/hero-himalaya-panorama.jpg" 
          alt="Himalayan Panorama" 
          class="w-full h-full object-cover hero-img object-center"
        />
        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-snow z-10"></div>
      </div>

      <div class="relative z-20 w-full max-w-5xl mx-auto px-6 text-center pt-10 pb-20">
        <h1 class="hero-text text-5xl md:text-7xl lg:text-8xl font-display font-black text-white uppercase leading-none mb-6 tracking-tight drop-shadow-md">
          8 of the World's 10 Highest Peaks.
          <span class="block text-accent mt-2">One Underrated Country.</span>
        </h1>
        
        <p class="hero-text text-lg md:text-2xl text-snow/90 mb-10 max-w-3xl mx-auto font-medium drop-shadow">
          Experience the raw majesty of Nepal. From the peak of Everest to the jungles of Chitwan, we curate bold and authentic adventures.
        </p>
        
        <div class="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="${buildTelLink()}" class="btn-primary w-full sm:w-auto text-lg px-8 py-4 shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 mr-2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Call Us Now
          </a>
          <a href="${buildSmsLink()}" class="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 font-semibold rounded shadow-lg transition-all duration-300 hover:bg-white hover:text-ink hover:-translate-y-0.5 focus:outline-none w-full sm:w-auto text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 mr-2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
            Send SMS Inquiry
          </a>
        </div>
      </div>
    </section>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);
}
