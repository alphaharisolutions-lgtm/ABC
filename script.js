/**
 * ABC Advanced Birth Care Hospital - Interactive Core & Scroll Animation Engine
 * Replicating Wix WH-1114 Template Signature Scroll Effects & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------------------
  // 1. Navigation & Header Sticky Effects
  // -------------------------------------------------------------------------
  const mainHeader = document.getElementById('mainHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const handleHeaderScroll = () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // Mobile Drawer Toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    const closeDrawer = () => {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    mobileLinks.forEach(link => link.addEventListener('click', closeDrawer));
  }

  // -------------------------------------------------------------------------
  // 2. Hero Arch Window Scroll-Driven Expansion (Wix Template Effect)
  // -------------------------------------------------------------------------
  const heroArchFrame = document.getElementById('heroArchFrame');
  const heroParallaxImg = document.getElementById('heroParallaxImg');
  const heroSection = document.getElementById('hero');

  const updateHeroArchAnimation = () => {
    if (!heroArchFrame || !heroSection) return;

    const scrollY = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    // Progress of scroll through the hero section (0 to 1)
    const progress = Math.min(Math.max(scrollY / (heroHeight * 0.75), 0), 1);

    // Expand width from 92% to 100%
    const currentWidth = 92 + (8 * progress);
    heroArchFrame.style.width = `${currentWidth}%`;

    // Flatten arch curve from 50% 140px down to 0px
    const archRadius = Math.max(140 * (1 - progress), 0);
    const archPercentage = Math.max(50 * (1 - progress), 0);
    heroArchFrame.style.borderTopLeftRadius = `${archPercentage}% ${archRadius}px`;
    heroArchFrame.style.borderTopRightRadius = `${archPercentage}% ${archRadius}px`;

    // Subtle parallax translate & scale for the photo
    if (heroParallaxImg) {
      const translateY = scrollY * 0.18;
      const scale = 1.04 + (0.06 * progress);
      heroParallaxImg.style.transform = `scale(${scale}) translateY(${translateY}px)`;
    }
  };

  window.addEventListener('scroll', updateHeroArchAnimation, { passive: true });
  updateHeroArchAnimation();

  // -------------------------------------------------------------------------
  // 3. Care Options: Pinned Section & Horizontal Scroll Animation
  // -------------------------------------------------------------------------
  const careSection = document.getElementById('care-options');
  const careStickyContainer = document.getElementById('careStickyContainer');
  const careTrackWrapper = document.getElementById('careTrackWrapper');
  const careTrack = document.getElementById('careTrack');
  const careProgressFill = document.getElementById('careProgressFill');
  const careScrollPrev = document.getElementById('careScrollPrev');
  const careScrollNext = document.getElementById('careScrollNext');

  let currentTranslateX = 0;
  let targetTranslateX = 0;
  let maxScrollDistance = 0;
  let isDesktop = window.innerWidth > 1024;

  const calculateTrackMetrics = () => {
    if (!careTrack || !careTrackWrapper) return;
    isDesktop = window.innerWidth > 1024;
    
    if (isDesktop && careSection) {
      const trackWidth = careTrack.scrollWidth;
      const wrapperWidth = careTrackWrapper.clientWidth;
      maxScrollDistance = Math.max(trackWidth - wrapperWidth + 120, 0);

      // Set section height to provide enough scroll distance for smooth horizontal scrolling
      careSection.style.height = `${window.innerHeight + maxScrollDistance}px`;
    } else {
      maxScrollDistance = 0;
      if (careSection) careSection.style.height = 'auto';
      if (careTrack) careTrack.style.transform = 'none';
    }
  };

  window.addEventListener('resize', calculateTrackMetrics);
  // Calculate after layout renders
  setTimeout(calculateTrackMetrics, 200);

  // Scroll Sync for Care Options Section
  const handleCareScroll = () => {
    if (!isDesktop || !careSection || !careTrack) return;

    const sectionRect = careSection.getBoundingClientRect();
    const sectionTop = sectionRect.top;
    const scrollTravel = -sectionTop;

    if (scrollTravel >= 0 && scrollTravel <= maxScrollDistance) {
      const progress = scrollTravel / maxScrollDistance;
      targetTranslateX = -scrollTravel;
      
      // Update progress bar
      if (careProgressFill) {
        careProgressFill.style.width = `${Math.min(Math.max(progress * 100, 16), 100)}%`;
      }
    } else if (scrollTravel < 0) {
      targetTranslateX = 0;
      if (careProgressFill) careProgressFill.style.width = '16%';
    } else if (scrollTravel > maxScrollDistance) {
      targetTranslateX = -maxScrollDistance;
      if (careProgressFill) careProgressFill.style.width = '100%';
    }
  };

  window.addEventListener('scroll', handleCareScroll, { passive: true });

  // Smooth lerp frame for horizontal track
  const animateHorizontalTrack = () => {
    if (isDesktop && careTrack) {
      currentTranslateX += (targetTranslateX - currentTranslateX) * 0.15;
      careTrack.style.transform = `translateX(${currentTranslateX}px)`;
    }
    requestAnimationFrame(animateHorizontalTrack);
  };
  requestAnimationFrame(animateHorizontalTrack);

  // Manual Arrow Navigation for Care Cards
  const shiftTrack = (direction) => {
    const cardStep = 410; // Card width + gap
    if (isDesktop) {
      const newTarget = Math.max(Math.min(targetTranslateX + (direction * cardStep), 0), -maxScrollDistance);
      const scrollNeeded = -newTarget;
      const sectionOffsetTop = careSection.offsetTop;
      window.scrollTo({
        top: sectionOffsetTop + scrollNeeded,
        behavior: 'smooth'
      });
    } else {
      if (careTrackWrapper) {
        careTrackWrapper.scrollBy({ left: -direction * cardStep, behavior: 'smooth' });
      }
    }
  };

  if (careScrollPrev) careScrollPrev.addEventListener('click', () => shiftTrack(1));
  if (careScrollNext) careScrollNext.addEventListener('click', () => shiftTrack(-1));

  // Drag-to-scroll support for Care Track
  let isPointerDown = false;
  let startPointerX = 0;
  let scrollStartX = 0;

  if (careTrackWrapper) {
    careTrackWrapper.addEventListener('pointerdown', (e) => {
      isPointerDown = true;
      startPointerX = e.clientX;
      scrollStartX = targetTranslateX;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const deltaX = e.clientX - startPointerX;
      if (isDesktop) {
        targetTranslateX = Math.max(Math.min(scrollStartX + deltaX, 0), -maxScrollDistance);
      }
    });

    window.addEventListener('pointerup', () => {
      isPointerDown = false;
    });
  }

  // -------------------------------------------------------------------------
  // 4. Animated Stats Counter
  // -------------------------------------------------------------------------
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimatedStats = false;

  const animateCounters = () => {
    statNumbers.forEach(elem => {
      const target = parseFloat(elem.dataset.target);
      const suffix = elem.dataset.suffix || '+';
      const isDecimal = target % 1 !== 0;
      const duration = 2000;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuad = 1 - (1 - progress) * (1 - progress);
        const currentVal = easeOutQuad * target;

        if (isDecimal) {
          elem.textContent = currentVal.toFixed(1) + suffix;
        } else {
          elem.textContent = Math.floor(currentVal).toLocaleString() + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          if (isDecimal) {
            elem.textContent = target.toFixed(1) + suffix;
          } else {
            elem.textContent = target.toLocaleString() + suffix;
          }
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const statsRibbon = document.querySelector('.stats-ribbon');
  if (statsRibbon && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimatedStats) {
          hasAnimatedStats = true;
          animateCounters();
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsRibbon);
  }

  // -------------------------------------------------------------------------
  // 5. Patient Stories / Testimonial Slider
  // -------------------------------------------------------------------------
  const slides = document.querySelectorAll('.story-slide');
  const prevQuote = document.getElementById('prevQuote');
  const nextQuote = document.getElementById('nextQuote');
  let currentSlide = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) slide.classList.add('active');
    });
  };

  if (prevQuote && nextQuote && slides.length > 0) {
    prevQuote.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });

    nextQuote.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });

    // Auto rotate every 7 seconds
    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 7000);
  }

  // -------------------------------------------------------------------------
  // 6. FAQ Accordion
  // -------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close other items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isActive) {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // -------------------------------------------------------------------------
  // 7. Care Options Details Modal System
  // -------------------------------------------------------------------------
  const modalData = {
    'modal-care-plans': {
      tag: 'Care Option 01',
      title: 'Personalized Maternity Care Plans',
      desc: 'Our individualized birth pathways honor your unique clinical needs and birth vision. From natural birth support to scheduled painless cesarean sections, we craft every milestone with precision.',
      specs: [
        'Initial 60-minute in-depth obstetric consult & birth plan mapping',
        'Continuous remote blood pressure & gestational monitoring',
        'Pelvic floor conditioning & prenatal clinical nutrition guidance',
        'Direct 24/7 hotline to your dedicated primary obstetrician',
        'Hospital suite pre-selection with partner amenities'
      ]
    },
    'modal-daily-living': {
      tag: 'Care Option 02',
      title: 'Daily Living & Postnatal Assistance',
      desc: 'The transition into motherhood requires patient, compassionate support. Our team of certified nurses and lactation consultants guides you during hospital recovery and continues care at your home.',
      specs: [
        'Certified International Board Lactation Consultant (IBCLC) bedside visits',
        'Newborn bath, soothing, and sleep conditioning masterclasses for parents',
        'In-home postpartum recovery checks and incision healing management',
        'Postnatal nutrition meal planning tailored for nursing mothers',
        'Dedicated baby care helpline during the first 90 days at home'
      ]
    },
    'modal-specialized-programs': {
      tag: 'Care Option 03',
      title: 'Specialized High-Risk & Fetal Care',
      desc: 'Equipped with world-class fetal diagnostic capabilities, our Maternal-Fetal Medicine (MFM) specialists provide advanced monitoring for multiples, gestational diabetes, pre-eclampsia, and complex deliveries.',
      specs: [
        'Voluson™ E10 4D high-resolution fetal anomaly and echocardiography scans',
        'Non-invasive prenatal genetic screening (NIPT) and amniocentesis',
        'Multidisciplinary tumor, cardiac, and endocrine joint clinics',
        'Emergency surgical readiness with subspecialty fetal intervention',
        'Direct seamless transfer protocols to our Level-III NICU'
      ]
    },
    'modal-emotional-support': {
      tag: 'Care Option 04',
      title: 'Perinatal Emotional & Mental Support',
      desc: 'A healthy birth encompasses emotional and psychological tranquility. We offer evidence-based wellness counseling, partner communication coaching, and compassionate postpartum blues screening.',
      specs: [
        'Licensed perinatal psychologists specialized in birth trauma and anxiety',
        'Couple coaching sessions to empower birth partners during labor',
        'Restorative prenatal mindfulness, gentle yoga, and hypnobirthing techniques',
        'Postpartum depression & anxiety early screening protocols',
        'Support groups connecting new mothers within the hospital community'
      ]
    },
    'modal-nicu': {
      tag: 'Care Option 05',
      title: 'Level-III Advanced NICU Center',
      desc: 'Designed for the smallest fighters, our Level-III NICU provides round-the-clock neonatal intensive care led by board-certified neonatologists and pediatric critical care specialists.',
      specs: [
        'Giraffe Omnibed incubators with continuous neurodevelopmental protection',
        'High-frequency oscillatory ventilation and inhaled nitric oxide therapy',
        'Kangaroo mother care bonding zones and private family quiet rooms',
        '24/7 dedicated neonatologist and neonatal nurse ratio (1:1 / 1:2)',
        'Comprehensive developmental follow-up clinic up to age 2'
      ]
    },
    'modal-suites': {
      tag: 'Care Option 06',
      title: 'Luxury LDRP Private Birthing Suites',
      desc: 'Our single-room LDRP (Labor, Delivery, Recovery, Postpartum) concept eliminates the stress of moving between different hospital wards, offering a serene, five-star hospital experience.',
      specs: [
        'Spacious private suites with customizable ambient mood lighting & soundscapes',
        'Hydrotherapy birthing pools and multi-position birthing beds',
        'Dedicated partner sleeper daybed with en-suite shower & Wi-Fi',
        '24/7 gourmet room service with nutritionist-crafted recovery meals',
        'Instant wireless neonatal monitoring telemetry'
      ]
    }
  };

  const careModalBackdrop = document.getElementById('careModalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const learnBtns = document.querySelectorAll('.card-learn-btn');

  const openCareModal = (modalKey) => {
    const data = modalData[modalKey];
    if (!data || !modalBody || !careModalBackdrop) return;

    modalBody.innerHTML = `
      <div class="modal-body-content">
        <span class="modal-tag">${data.tag}</span>
        <h3 class="modal-title" id="modalTitle">${data.title}</h3>
        <p class="modal-desc">${data.desc}</p>
        <ul class="modal-spec-list">
          ${data.specs.map(spec => `<li>${spec}</li>`).join('')}
        </ul>
        <div style="margin-top: 1rem; display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="#lets-talk" class="btn btn-pill btn-primary" onclick="closeCareModal()">Book This Service</a>
          <button class="btn btn-pill btn-outline" onclick="closeCareModal()">Close</button>
        </div>
      </div>
    `;

    careModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeCareModal = () => {
    if (!careModalBackdrop) return;
    careModalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  learnBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const modalKey = btn.dataset.modal;
      openCareModal(modalKey);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', window.closeCareModal);

  if (careModalBackdrop) {
    careModalBackdrop.addEventListener('click', (e) => {
      if (e.target === careModalBackdrop) window.closeCareModal();
    });
  }

  // -------------------------------------------------------------------------
  // 8. Consultation / Appointment Form Submission
  // -------------------------------------------------------------------------
  const consultationForm = document.getElementById('consultationForm');
  const toastNotification = document.getElementById('toastNotification');
  const submitBtn = document.getElementById('submitBtn');

  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Processing...</span>`;
      }

      // Simulate network request
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Confirm Appointment Request</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
        }

        // Show Toast
        if (toastNotification) {
          toastNotification.classList.add('show');
          setTimeout(() => {
            toastNotification.classList.remove('show');
          }, 5000);
        }

        consultationForm.reset();
      }, 900);
    });
  }

  // -------------------------------------------------------------------------
  // 9. Smooth Scroll Anchors
  // -------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
