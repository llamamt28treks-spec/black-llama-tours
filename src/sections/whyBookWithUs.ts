import { createEl } from '../utils/dom';

export function mountWhyBookWithUs(container: HTMLElement) {
  const html = `
    <section class="py-16 sm:py-24 bg-surface border-y border-line/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div class="text-center mb-16 why-header">
          <h2 class="text-accent font-bold tracking-widest uppercase text-sm mb-4">Trust & Expertise</h2>
          <h3 class="text-3xl sm:text-4xl font-display font-bold text-ink">Why Travel with Black Llama?</h3>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <!-- Feature 1 -->
          <div class="why-card bg-snow p-8 rounded-xl border border-line/40 shadow-sm hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-glacier/10 text-glacier rounded-lg flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <h4 class="text-xl font-display font-bold mb-3 text-ink">Local Expertise</h4>
            <p class="text-slate leading-relaxed">Born and raised in Nepal. We know the hidden trails, the best local eateries, and the authentic stories behind every temple.</p>
          </div>
          
          <!-- Feature 2 -->
          <div class="why-card bg-snow p-8 rounded-xl border border-line/40 shadow-sm hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <h4 class="text-xl font-display font-bold mb-3 text-ink">Licensed Guides</h4>
            <p class="text-slate leading-relaxed">Your safety is our priority. All our guides are government-licensed, wilderness first-aid certified, and highly experienced.</p>
          </div>
          
          <!-- Feature 3 -->
          <div class="why-card bg-snow p-8 rounded-xl border border-line/40 shadow-sm hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-ink/5 text-ink rounded-lg flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
              </svg>
            </div>
            <h4 class="text-xl font-display font-bold mb-3 text-ink">Custom Itineraries</h4>
            <p class="text-slate leading-relaxed">Every traveler is unique. We specialize in tailoring packages to your pace, preferences, and sense of adventure.</p>
          </div>
          
          <!-- Feature 4 -->
          <div class="why-card bg-snow p-8 rounded-xl border border-line/40 shadow-sm hover:shadow-md transition-shadow">
            <div class="w-12 h-12 bg-glacier/10 text-glacier rounded-lg flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
              </svg>
            </div>
            <h4 class="text-xl font-display font-bold mb-3 text-ink">24/7 Support</h4>
            <p class="text-slate leading-relaxed">From the moment you land to your departure flight, we are just a call or SMS away, ensuring a seamless journey.</p>
          </div>

        </div>
      </div>
    </section>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);
}
