import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (isReducedMotion) {
    // Reveal all elements immediately
    gsap.set('.hero-text, .hero-cta, .about-content, .about-image, .tours-header, .gallery-header, .why-header, .why-card, .contact-info, .contact-form-container', {
      opacity: 1,
      y: 0
    });
    return;
  }

  // Navbar transition
  const navbar = document.getElementById('navbar');
  const navBrand = document.getElementById('nav-brand');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'py-3');
      navbar?.classList.remove('bg-transparent', 'py-4');
      navBrand?.classList.add('text-ink');
      navBrand?.classList.remove('text-white');
      navLinks.forEach(l => {
        l.classList.add('text-ink');
        l.classList.remove('text-white');
      });
      mobileBtn?.classList.add('text-ink');
      mobileBtn?.classList.remove('text-white');
    } else {
      navbar?.classList.add('bg-transparent', 'py-4');
      navbar?.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'py-3');
      navBrand?.classList.add('text-white');
      navBrand?.classList.remove('text-ink');
      navLinks.forEach(l => {
        l.classList.add('text-white');
        l.classList.remove('text-ink');
      });
      mobileBtn?.classList.add('text-white');
      mobileBtn?.classList.remove('text-ink');
    }
  });

  // Hero Entrance
  const tl = gsap.timeline();
  tl.fromTo('.hero-text', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' })
    .fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');

  // Hero Parallax
  gsap.to('.hero-img', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // About Section Reveal
  gsap.fromTo('.about-content', 
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '#about', start: 'top 80%' } }
  );
  gsap.fromTo('.about-image', 
    { opacity: 0, x: 30 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '#about', start: 'top 80%' } }
  );

  // Tours Header
  gsap.fromTo('.tours-header',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '#tours', start: 'top 85%' } }
  );

  // Gallery Stagger
  gsap.fromTo('.gallery-header',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '#gallery', start: 'top 85%' } }
  );
  gsap.fromTo('.gallery-item',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out', scrollTrigger: { trigger: '#gallery', start: 'top 75%' } }
  );

  // Why Book With Us Stagger
  gsap.fromTo('.why-header',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.why-header', start: 'top 85%' } }
  );
  gsap.fromTo('.why-card',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out', scrollTrigger: { trigger: '.why-card', start: 'top 80%' } }
  );

  // Contact Reveal
  gsap.fromTo('.contact-info',
    { opacity: 0, x: -30 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '#contact', start: 'top 80%' } }
  );
  gsap.fromTo('.contact-form-container',
    { opacity: 0, x: 30 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '#contact', start: 'top 80%' } }
  );
}
