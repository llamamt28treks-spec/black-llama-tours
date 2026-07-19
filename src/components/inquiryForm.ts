import { createEl, qs } from '../utils/dom';
import { tours } from '../data/tours';
import { buildInquirySmsLink, buildEmailLink } from '../lib/contactLinks';

export function createInquiryForm(): HTMLElement {
  const form = createEl('form', {
    classes: ['space-y-6'],
    attributes: { id: 'inquiry-form' }
  });

  const tourOptions = tours.map(t => `<option value="${t.title}">${t.title}</option>`).join('');

  const html = `
    <div>
      <label for="name" class="block text-sm font-medium text-slate mb-1">Your Name</label>
      <input type="text" id="name" required class="w-full px-4 py-3 rounded-lg border border-line focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-shadow bg-surface text-ink" placeholder="John Doe">
    </div>
    
    <div>
      <label for="tour" class="block text-sm font-medium text-slate mb-1">Preferred Tour</label>
      <select id="tour" required class="w-full px-4 py-3 rounded-lg border border-line focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-shadow bg-surface text-ink appearance-none">
        <option value="" disabled selected>Select a package</option>
        ${tourOptions}
      </select>
    </div>
    
    <div>
      <label for="date" class="block text-sm font-medium text-slate mb-1">Estimated Travel Date</label>
      <input type="text" id="date" required class="w-full px-4 py-3 rounded-lg border border-line focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-shadow bg-surface text-ink" placeholder="e.g. October 2026">
    </div>
    
    <div>
      <label for="message" class="block text-sm font-medium text-slate mb-1">Additional Details</label>
      <textarea id="message" rows="4" class="w-full px-4 py-3 rounded-lg border border-line focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-shadow bg-surface text-ink resize-none" placeholder="Any specific requirements or questions?"></textarea>
    </div>
    
    <div class="flex flex-col sm:flex-row gap-4 pt-2">
      <button type="submit" class="btn-primary flex-1 shadow-md">
        Send via SMS
      </button>
      <button type="button" id="email-fallback-btn" class="btn-secondary flex-1 shadow-sm">
        Email Instead
      </button>
    </div>
    <p class="text-xs text-slate mt-4 text-center">SMS will open your default messaging app with a pre-filled message.</p>
  `;

  form.innerHTML = html;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleFormSubmit('sms');
  });

  // Small delay to attach the listener after DOM insertion
  setTimeout(() => {
    const emailBtn = qs('#email-fallback-btn', form);
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        if ((form as HTMLFormElement).checkValidity()) {
          handleFormSubmit('email');
        } else {
          (form as HTMLFormElement).reportValidity();
        }
      });
    }
  }, 0);

  function handleFormSubmit(method: 'sms' | 'email') {
    const nameInput = qs<HTMLInputElement>('#name', form);
    const tourInput = qs<HTMLSelectElement>('#tour', form);
    const dateInput = qs<HTMLInputElement>('#date', form);
    const messageInput = qs<HTMLTextAreaElement>('#message', form);

    if (!nameInput || !tourInput || !dateInput || !messageInput) return;

    const name = nameInput.value;
    const tour = tourInput.value;
    const date = dateInput.value;
    const message = messageInput.value;

    let link = '';
    if (method === 'sms') {
      link = buildInquirySmsLink(name, tour, date, message);
    } else {
      link = buildEmailLink(name, tour, date, message);
    }

    window.location.href = link;
  }

  return form;
}
