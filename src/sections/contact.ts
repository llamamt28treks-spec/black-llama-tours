import { createEl, qs } from '../utils/dom';
import { createInquiryForm } from '../components/inquiryForm';
import { DISPLAY_PHONE, EMAIL, buildTelLink, buildQuickSmsLink } from '../lib/contactLinks';

export function mountContact(container: HTMLElement) {
  const html = `
    <section id="contact" class="py-16 sm:py-24 bg-snow relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          
          <div class="contact-info">
            <h2 class="text-accent font-bold tracking-widest uppercase text-sm mb-4">Get in Touch</h2>
            <h3 class="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-ink mb-6 sm:mb-8">Start Your Journey.</h3>
            
            <p class="text-base sm:text-lg text-slate mb-8 sm:mb-10 max-w-md">
              Whether you're ready to book or just exploring ideas, our local experts are here to help you craft the perfect Himalayan adventure.
            </p>

            <!-- Quick contact actions — especially useful on mobile -->
            <div class="flex flex-col sm:flex-row gap-3 mb-8 sm:mb-10">
              <a href="${buildQuickSmsLink()}" class="btn-primary flex-1 justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 mr-2 shrink-0">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                </svg>
                Text Us — Pre-filled Inquiry
              </a>
              <a href="${buildTelLink()}" class="btn-secondary flex-1 justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 mr-2 shrink-0">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call ${DISPLAY_PHONE}
              </a>
            </div>
            
            <div class="space-y-6 sm:space-y-8 mb-8 sm:mb-10">
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-bold text-ink">Our Office</h4>
                  <p class="text-slate mt-1">Saatghumti, Thamel<br/>Kathmandu, Nepal</p>
                </div>
              </div>
              
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.436-4.136-7.032-7.032l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-bold text-ink">Phone & Text</h4>
                  <a href="${buildTelLink()}" class="text-slate mt-1 hover:text-accent transition-colors block">${DISPLAY_PHONE}</a>
                  <a href="${buildQuickSmsLink()}" class="text-accent text-sm font-semibold mt-1 hover:text-red-700 transition-colors inline-block">Send a pre-filled text inquiry →</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-bold text-ink">Email</h4>
                  <a href="mailto:${EMAIL}" class="text-slate mt-1 hover:text-accent transition-colors block break-all">${EMAIL}</a>
                </div>
              </div>
            </div>
            
            <!-- Google Map -->
            <div class="w-full h-52 sm:h-64 rounded-xl overflow-hidden shadow-sm border border-line/50">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14127.42065842831!2d85.30404313076822!3d27.721731608670868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fcb77fd4bd%3A0x58099b1deffed8d4!2sThamel%2C%20Kathmandu%2044600%2C%20Nepal!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>

          </div>
          
          <div class="contact-form-container bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl border border-line/30">
            <h4 class="text-xl sm:text-2xl font-display font-bold text-ink mb-2">Send a Detailed Inquiry</h4>
            <p class="text-sm text-slate mb-6">Fill in your details — we'll open your messaging app with everything pre-filled.</p>
            <!-- Form injected here -->
          </div>
          
        </div>
      </div>
    </section>
  `;

  const wrapper = createEl('div');
  wrapper.innerHTML = html;
  container.appendChild(wrapper.firstElementChild!);

  const formContainer = qs('.contact-form-container', container);
  if (formContainer) {
    formContainer.appendChild(createInquiryForm());
  }
}
