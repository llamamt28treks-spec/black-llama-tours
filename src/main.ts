import './styles/base.css';
import { mountNavbar } from './components/navbar';
import { mountHero } from './sections/hero';
import { mountAbout } from './sections/about';
import { mountTours } from './sections/tours';
import { mountGallery } from './sections/gallery';
import { mountWhyBookWithUs } from './sections/whyBookWithUs';
import { mountContact } from './sections/contact';
import { mountFooter } from './sections/footer';
import { mountFloatingContactButtons } from './components/floatingContactButtons';
import { mountMobileContactBar } from './components/mobileContactBar';
import { initSmoothScroll } from './lib/smoothScroll';
import { initAnimations } from './lib/animations';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.querySelector<HTMLDivElement>('#app')!;
  
  // 1. Mount structural sections in order
  mountNavbar(app);
  mountHero(app);
  mountAbout(app);
  mountTours(app);
  mountGallery(app);
  mountWhyBookWithUs(app);
  mountContact(app);
  mountFooter(app);
  mountFloatingContactButtons(app);
  mountMobileContactBar(app);
  
  // 2. Initialize UX features
  // Wait a tick for DOM to fully settle before calculating heights for ScrollTrigger
  setTimeout(() => {
    initSmoothScroll();
    initAnimations();
  }, 100);
});
