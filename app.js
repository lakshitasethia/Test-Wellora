document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     2. NAVIGATION HEADER SCROLL DYNAMICS
     ========================================================================== */
  const header = document.getElementById('site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('site-header-scrolled');
      } else {
        header.classList.remove('site-header-scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    // Initial check on load
    handleScroll();
  }

  /* ==========================================================================
     3. FADE-IN ON SCROLL (INTERSECTION OBSERVER)
     ========================================================================== */
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const fadeObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
  };
  
  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Stop observing once visible
      }
    });
  }, fadeObserverOptions);
  
  fadeElements.forEach((el, index) => {
    // Proactively stagger delay clinical cards if no delay class is present
    if (el.classList.contains('module-card') && !el.classList.contains('delay-100') && index > 0) {
      const staggerDelay = (index % 4) * 100;
      el.style.transitionDelay = `${staggerDelay}ms`;
    }
    fadeObserver.observe(el);
  });

  /* ==========================================================================
     4. EMR RELATION CONNECTIONS INTERACTION
     ========================================================================== */
  const relationCards = document.querySelectorAll('.relation-card');
  const connectorSvg = document.querySelector('.connector-svg');
  const emrCenterCard = document.querySelector('.emr-center-card');
  const linePaths = document.querySelectorAll('.line-path');
  
  relationCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const cardId = card.id; // rel-front-desk, rel-clinical-care, etc.
      const moduleId = cardId.replace('rel-', ''); // front-desk, clinical-care, etc.
      
      // 1. Highlight the current card
      card.classList.add('active-hover');
      
      // 2. Highlight corresponding line and fade others
      if (connectorSvg) {
        connectorSvg.classList.add('fade-others');
        connectorSvg.classList.add(`highlight-${moduleId}`);
        
        // Mark current path highlighted
        const targetPath = document.getElementById(`line-${moduleId}`);
        if (targetPath) {
          targetPath.classList.add('highlighted');
        }
      }
      
      // 3. Pulse the center EMR database card
      if (emrCenterCard) {
        emrCenterCard.classList.add('pulse-active');
        
        // Dynamically alter sub-elements in EMR card to match hovered module color
        const activeColor = getComputedStyle(document.documentElement).getPropertyValue(`--color-${moduleId}`).trim();
        emrCenterCard.style.borderColor = activeColor;
        emrCenterCard.style.boxShadow = `0 16px 48px rgba(8, 60, 192, 0.15), 0 0 20px ${activeColor}50`;
      }
    });
    
    card.addEventListener('mouseleave', () => {
      const cardId = card.id;
      const moduleId = cardId.replace('rel-', '');
      
      // 1. Remove highlight from card
      card.classList.remove('active-hover');
      
      // 2. Remove highlighting classes from SVG
      if (connectorSvg) {
        connectorSvg.classList.remove('fade-others');
        connectorSvg.classList.remove(`highlight-${moduleId}`);
        
        const targetPath = document.getElementById(`line-${moduleId}`);
        if (targetPath) {
          targetPath.classList.remove('highlighted');
        }
      }
      
      // 3. Reset the center EMR card styling
      if (emrCenterCard) {
        emrCenterCard.classList.remove('pulse-active');
        emrCenterCard.style.borderColor = '';
        emrCenterCard.style.boxShadow = '';
      }
    });
  });
});
