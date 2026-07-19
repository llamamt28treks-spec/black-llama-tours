import { createEl } from '../utils/dom';

export function mountAbout(container: HTMLElement) {
  const html = `
    <section id="about" class="py-16 sm:py-24 bg-snow relative">
      <!-- Decorative background element -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 items-center">
          
          <div class="about-content space-y-6">
            <h2 class="text-accent font-bold tracking-widest uppercase text-sm">About Black Llama</h2>
            <h3 class="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight">
              Rooted in Thamel.<br/>
              <span class="text-slate">Elevating Nepal.</span>
            </h3>
            <p class="text-lg text-slate leading-relaxed">
              Based in the vibrant heart of Thamel, Kathmandu, Black Llama Tours and Travels is born from a deep respect for the Himalayas and a passion for sharing authentic Nepali experiences. We aren't just another booking agency—we are local experts, seasoned guides, and your trusted partners in exploration.
            </p>
            <p class="text-lg text-slate leading-relaxed">
              From the dizzying heights of Everest to the tranquil waters of Phewa Lake and the dense jungles of Chitwan, we curate journeys that are as bold and unforgettable as the landscapes themselves. 
            </p>
            
            <div class="pt-4 grid grid-cols-2 gap-8">
              <div>
                <p class="text-4xl font-display font-black text-ink">10+</p>
                <p class="text-sm font-semibold text-slate uppercase mt-1">Years Experience</p>
              </div>
              <div>
                <p class="text-4xl font-display font-black text-ink">100%</p>
                <p class="text-sm font-semibold text-slate uppercase mt-1">Local Experts</p>
              </div>
            </div>
          </div>
          
          <div class="about-image relative">
            <div class="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img src="/assets/images/gallery/gallery-prayer-flags.jpg" alt="Prayer flags in the Himalayas" class="w-full h-full object-cover" loading="lazy" />
            </div>
            <!-- Decorative outline -->
            <div class="absolute -bottom-6 -right-6 w-full h-full border-2 border-line rounded-2xl z-0 hidden md:block"></div>
          </div>
          
        </div>
      </div>
    </section>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);
}
