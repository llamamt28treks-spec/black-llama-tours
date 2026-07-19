import { buildTelLink, DISPLAY_PHONE } from '../lib/contactLinks';
import { createEl } from '../utils/dom';

export function mountNavbar(container: HTMLElement) {
  const html = `
    <nav id="navbar" class="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4 px-6 md:px-12 bg-transparent">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 group">
          <img src="/assets/images/logo/black_llamas.jpeg" alt="Black Llama Tours Logo" class="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-transparent group-hover:border-accent transition-colors" />
          <span class="font-display font-bold text-xl md:text-2xl tracking-wide uppercase text-white transition-colors duration-300" id="nav-brand">Black Llama</span>
        </a>

        <!-- Desktop Links -->
        <div class="hidden md:flex items-center gap-8">
          <a href="#about" class="text-white hover:text-accent font-medium transition-colors nav-link relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">About</a>
          <a href="#tours" class="text-white hover:text-accent font-medium transition-colors nav-link relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">Tours</a>
          <a href="#gallery" class="text-white hover:text-accent font-medium transition-colors nav-link relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">Gallery</a>
          <a href="${buildTelLink()}" class="btn-primary text-sm py-2 px-4 shadow-none">
            Call ${DISPLAY_PHONE}
          </a>
        </div>

        <!-- Mobile Menu Toggle -->
        <button id="mobile-menu-btn" class="md:hidden text-white hover:text-accent focus:outline-none" aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-8 h-8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      <div id="mobile-menu" class="absolute top-full left-0 w-full bg-ink/95 backdrop-blur-md hidden flex-col items-center py-6 gap-6 shadow-xl border-t border-line/10">
        <a href="#about" class="text-white text-lg font-medium hover:text-accent transition-colors mobile-link">About</a>
        <a href="#tours" class="text-white text-lg font-medium hover:text-accent transition-colors mobile-link">Tours</a>
        <a href="#gallery" class="text-white text-lg font-medium hover:text-accent transition-colors mobile-link">Gallery</a>
        <a href="#contact" class="text-white text-lg font-medium hover:text-accent transition-colors mobile-link">Contact</a>
        <a href="${buildTelLink()}" class="btn-primary mt-2">Call Now</a>
      </div>
    </nav>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);

  // Mobile Menu Logic
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
      });
    });
  }
}
