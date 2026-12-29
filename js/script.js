/* ==========================================================================
   Dr. Ananya Sharma — Academic Portfolio Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Non-blocking Page Navigation Loader Bar
     ------------------------------------------------------------------------ */
  const loaderBar = document.querySelector('.page-loader-bar');
  if (loaderBar) {
    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (
        href &&
        !href.startsWith('#') &&
        !href.startsWith('mailto:') &&
        !href.startsWith('tel:') &&
        link.target !== '_blank'
      ) {
        link.addEventListener('click', () => {
          loaderBar.classList.add('active');
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navbar Scroll Effect & Active Page Highlighting
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.academic-navbar');
  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 36) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // Active nav link detection
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.academic-navbar .nav-link').forEach((link) => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPath) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  /* ------------------------------------------------------------------------
     3. Back-to-Top Button
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 380) {
          backToTopBtn.classList.add('show');
        } else {
          backToTopBtn.classList.remove('show');
        }
      },
      { passive: true }
    );

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations (Intersection Observer)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     5. Animated Statistics Counters
     ------------------------------------------------------------------------ */
  const counterElements = document.querySelectorAll('.counter-value[data-target]');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (Number.isNaN(target)) return;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    };
    requestAnimationFrame(step);
  };

  if (counterElements.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counterElements.forEach((el) => counterObserver.observe(el));
  } else {
    counterElements.forEach((el) => animateCounter(el));
  }

  /* ------------------------------------------------------------------------
     6. Research Page: Category Filters, Live Search & Publication Details Modal
     ------------------------------------------------------------------------ */
  const researchGrid = document.getElementById('researchGrid');
  if (researchGrid) {
    const filterButtons = document.querySelectorAll('#researchFilters .filter-btn');
    const searchInput = document.getElementById('researchSearch');
    const researchCards = Array.from(researchGrid.querySelectorAll('.research-item'));
    const emptyState = document.getElementById('researchEmptyState');

    let activeCategory = 'all';

    const applyResearchFilters = () => {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let visibleCount = 0;

      researchCards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === 'all' || category === activeCategory;
        const matchesQuery = !query || text.includes(query);

        if (matchesCat && matchesQuery) {
          card.style.display = '';
          visibleCount += 1;
        } else {
          card.style.display = 'none';
        }
      });

      if (emptyState) {
        emptyState.classList.toggle('d-none', visibleCount > 0);
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-filter') || 'all';
        applyResearchFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyResearchFilters);
    }

    // Publication Details Modal
    const pubModalEl = document.getElementById('publicationModal');
    if (pubModalEl && typeof bootstrap !== 'undefined') {
      const pubModal = new bootstrap.Modal(pubModalEl);
      const modalTitle = document.getElementById('pubModalTitle');
      const modalVenue = document.getElementById('pubModalVenue');
      const modalAuthors = document.getElementById('pubModalAuthors');
      const modalAbstract = document.getElementById('pubModalAbstract');
      const modalDoi = document.getElementById('pubModalDoi');
      const modalCategory = document.getElementById('pubModalCategory');
      const copyBibBtn = document.getElementById('copyBibtexBtn');

      let currentBibtex = '';

      document.querySelectorAll('.read-more-pub').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalTitle.textContent = btn.dataset.title || '';
          modalVenue.textContent = btn.dataset.venue || '';
          modalAuthors.textContent = btn.dataset.authors || '';
          modalAbstract.textContent = btn.dataset.abstract || '';
          modalDoi.textContent = btn.dataset.doi || '';
          modalCategory.textContent = btn.dataset.type || '';
          currentBibtex = btn.dataset.bibtex || '';

          if (copyBibBtn) {
            copyBibBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy Citation (BibTeX)';
          }
          pubModal.show();
        });
      });

      if (copyBibBtn) {
        copyBibBtn.addEventListener('click', async () => {
          if (!currentBibtex) return;
          try {
            await navigator.clipboard.writeText(currentBibtex);
            copyBibBtn.innerHTML = '<i class="bi bi-check2"></i> Copied to Clipboard';
          } catch {
            copyBibBtn.innerHTML = '<i class="bi bi-info-circle"></i> Clipboard unavailable';
          }
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. Achievements Page: Category Filter
     ------------------------------------------------------------------------ */
  const achievementGrid = document.getElementById('achievementGrid');
  if (achievementGrid) {
    const achButtons = document.querySelectorAll('#achievementFilters .filter-btn');
    const achCards = Array.from(achievementGrid.querySelectorAll('.achievement-item'));

    achButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        achButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter') || 'all';
        achCards.forEach((card) => {
          const cat = card.getAttribute('data-category') || '';
          card.style.display = filter === 'all' || cat === filter ? '' : 'none';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Gallery Page: Category Filter & Interactive Lightbox
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('galleryLightbox');
  if (galleryGrid && lightbox) {
    const galleryFilters = document.querySelectorAll('#galleryFilters .filter-btn');
    const galleryItems = Array.from(galleryGrid.querySelectorAll('.gallery-item'));
    const lbImg = document.getElementById('lightboxImage');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbMeta = document.getElementById('lightboxMeta');
    const lbCounter = document.getElementById('lightboxCounter');
    const lbClose = document.getElementById('lightboxClose');
    const lbPrev = document.getElementById('lightboxPrev');
    const lbNext = document.getElementById('lightboxNext');

    let visibleItems = [...galleryItems];
    let currentIndex = 0;

    galleryFilters.forEach((btn) => {
      btn.addEventListener('click', () => {
        galleryFilters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter') || 'all';

        galleryItems.forEach((item) => {
          const cat = item.getAttribute('data-category') || '';
          const show = filter === 'all' || cat === filter;
          item.style.display = show ? '' : 'none';
        });

        visibleItems = galleryItems.filter((item) => item.style.display !== 'none');
      });
    });

    const updateLightbox = (index) => {
      if (visibleItems.length === 0) return;
      currentIndex = (index + visibleItems.length) % visibleItems.length;
      const item = visibleItems[currentIndex];
      const img = item.querySelector('img');
      lbImg.src = img.getAttribute('src') || '';
      lbImg.alt = img.getAttribute('alt') || '';
      lbTitle.textContent = item.dataset.title || '';
      lbMeta.textContent = item.dataset.meta || '';
      lbCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
    };

    const openLightbox = (item) => {
      const idx = visibleItems.indexOf(item);
      if (idx === -1) return;
      updateLightbox(idx);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => openLightbox(item));
    });

    lbClose?.addEventListener('click', closeLightbox);
    lbPrev?.addEventListener('click', () => updateLightbox(currentIndex - 1));
    lbNext?.addEventListener('click', () => updateLightbox(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') updateLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') updateLightbox(currentIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation & Honest Submission Handling
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    // Configure your Formspree / Web3Forms / backend endpoint here when deploying live:
    const FORM_ENDPOINT = contactForm.getAttribute('data-endpoint') || '';

    const fullName = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const subject = document.getElementById('contactSubject');
    const message = document.getElementById('contactMessage');
    const statusBox = document.getElementById('formStatusBox');
    const submitBtn = document.getElementById('contactSubmitBtn');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const setFieldValidity = (input, isValid, errorMsg) => {
      const feedback = input.parentElement.querySelector('.invalid-feedback');
      if (isValid) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
      } else {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
        if (feedback && errorMsg) feedback.textContent = errorMsg;
      }
      return isValid;
    };

    const validateForm = () => {
      const v1 = setFieldValidity(
        fullName,
        fullName.value.trim().length >= 2,
        'Please enter your full name (at least 2 characters).'
      );
      const v2 = setFieldValidity(
        email,
        emailRegex.test(email.value.trim()),
        'Please enter a valid email address.'
      );
      const v3 = setFieldValidity(
        subject,
        subject.value.trim().length >= 3,
        'Please enter a clear subject (at least 3 characters).'
      );
      const v4 = setFieldValidity(
        message,
        message.value.trim().length >= 15,
        'Please enter a message of at least 15 characters.'
      );
      return v1 && v2 && v3 && v4;
    };

    [fullName, email, subject, message].forEach((field) => {
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid') || field.classList.contains('is-valid')) {
          validateForm();
        }
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm()) {
        statusBox.className = 'alert alert-danger mt-3';
        statusBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill me-2"></i>Please correct the highlighted fields before submitting.';
        statusBox.classList.remove('d-none');
        return;
      }

      // If a real backend endpoint is configured, submit via fetch
      if (FORM_ENDPOINT) {
        submitBtn.disabled = true;
        submitBtn.innerHTML =
          '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';

        try {
          const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: fullName.value.trim(),
              email: email.value.trim(),
              subject: subject.value.trim(),
              message: message.value.trim()
            })
          });

          if (response.ok) {
            statusBox.className = 'alert alert-success mt-3';
            statusBox.innerHTML =
              '<i class="bi bi-check-circle-fill me-2"></i>Thank you! Your inquiry has been delivered successfully.';
            contactForm.reset();
            [fullName, email, subject, message].forEach((f) => f.classList.remove('is-valid'));
          } else {
            throw new Error(`Server responded with ${response.status}`);
          }
        } catch (err) {
          statusBox.className = 'alert alert-danger mt-3';
          statusBox.innerHTML =
            '<i class="bi bi-x-circle-fill me-2"></i>Unable to send message right now. Please try again later or email directly.';
        } finally {
          statusBox.classList.remove('d-none');
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Send Message <i class="bi bi-send ms-1"></i>';
        }
      } else {
        // Static demo mode: do NOT display a fake success message; provide honest feedback & mailto fallback
        const mailtoSubject = encodeURIComponent(subject.value.trim());
        const mailtoBody = encodeURIComponent(
          `Name: ${fullName.value.trim()}\nEmail: ${email.value.trim()}\n\n${message.value.trim()}`
        );
        const mailtoUrl = `mailto:ananya.sharma@dypcoe-demo.edu.in?subject=${mailtoSubject}&body=${mailtoBody}`;

        statusBox.className = 'alert alert-warning mt-3';
        statusBox.innerHTML = `
          <div class="d-flex flex-column gap-2">
            <div><i class="bi bi-info-circle-fill me-2"></i><strong>Validation passed (Static Demo Mode):</strong> No email backend endpoint is connected yet, so this form did not transmit over a server.</div>
            <div><a href="${mailtoUrl}" class="btn btn-sm btn-pink"><i class="bi bi-envelope-arrow-up me-1"></i> Open in Your Email Client</a></div>
          </div>
        `;
        statusBox.classList.remove('d-none');
      }
    });
  }
});
