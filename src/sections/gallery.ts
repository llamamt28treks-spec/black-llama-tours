import { createEl } from '../utils/dom';

export function mountGallery(container: HTMLElement) {
  const html = `
    <section id="gallery" class="py-16 sm:py-24 bg-ink text-snow relative overflow-hidden">
      <!-- Subtle top border -->
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-line/20 to-transparent"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div class="text-center mb-16 gallery-header">
          <h2 class="text-accent font-bold tracking-widest uppercase text-sm mb-4">Gallery</h2>
          <h3 class="text-3xl sm:text-4xl md:text-5xl font-display font-bold">Glimpses of the Extraordinary</h3>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          <div class="gallery-item group relative aspect-square overflow-hidden rounded-lg sm:col-span-2 lg:col-span-2 sm:row-span-2">
            <img src="/assets/images/gallery/gallery-mountain-flight-view.jpg" alt="Himalayan Mountain Flight View" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6">
              <span class="text-white font-display font-medium text-lg sm:text-xl">Everest Scenic Flight</span>
            </div>
          </div>
          
          <div class="gallery-item group relative aspect-square overflow-hidden rounded-lg">
            <img src="/assets/images/gallery/gallery-sherpa-village.jpg" alt="Sherpa Village in the Khumbu Region" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span class="text-white font-display font-medium">Khumbu Valley</span>
            </div>
          </div>
          
          <div class="gallery-item group relative aspect-square overflow-hidden rounded-lg">
            <img src="/assets/images/gallery/gallery-rafting-trishuli.jpg" alt="White water rafting on the Trishuli river" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span class="text-white font-display font-medium">Trishuli Rafting</span>
            </div>
          </div>
          
          <div class="gallery-item group relative aspect-square overflow-hidden rounded-lg sm:col-span-2 lg:col-span-2">
            <img src="/assets/images/tours/chitwan-national-park-rhino.jpg" alt="One-horned Rhino in Chitwan" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6">
              <span class="text-white font-display font-medium text-lg sm:text-xl">Chitwan Wildlife</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);
}
