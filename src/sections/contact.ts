import { createEl, qs } from '../utils/dom';
import { createInquiryForm } from '../components/inquiryForm';
import { DISPLAY_PHONE, buildTelLink } from '../lib/contactLinks';

export function mountContact(container: HTMLElement) {
  const html = `
    <section id="contact" class="py-24 bg-snow relative">
      <div class="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div class="contact-info">
            <h2 class="text-accent font-bold tracking-widest uppercase text-sm mb-4">Get in Touch</h2>
            <h3 class="text-4xl md:text-5xl font-display font-bold text-ink mb-8">Start Your Journey.</h3>
            
            <p class="text-lg text-slate mb-10 max-w-md">
              Whether you're ready to book or just exploring ideas, our local experts are here to help you craft the perfect Himalayan adventure.
            </p>
            
            <div class="space-y-8 mb-10">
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
                  <h4 class="font-bold text-ink">Call Us</h4>
                  <a href="${buildTelLink()}" class="text-slate mt-1 hover:text-accent transition-colors block">${DISPLAY_PHONE}</a>
                </div>
              </div>
            </div>
            
            <!-- Google Map -->
            <div class="w-full h-64 rounded-xl overflow-hidden shadow-sm border border-line/50">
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
          
          <div class="contact-form-container bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-line/30">
            <h4 class="text-2xl font-display font-bold text-ink mb-6">Send an Inquiry</h4>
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
