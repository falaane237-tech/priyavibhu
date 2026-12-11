/* ═══════════════════════════════════════════════════════════════
   PRIYA ❤ VIBHU — A LUXURY WEDDING CELEBRATION
   Interactions, countdowns, music & little moments of magic.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     ✎ EDITABLE EVENT SETTINGS
     Change the times here when the final ceremony timings arrive.
     All times are written in India Standard Time (+05:30).
     ───────────────────────────────────────────────────────────── */
  const EVENTS = {
    engagement: {
      target: '2027-02-10T00:00:00+05:30', // ← ceremony date & time (IST)
      calendarDate: '20270210',
      calendarEnd: '20270211',
      calendarTitle: 'Priya & Vibhu — Engagement Ceremony',
      calendarDescription: 'The ring ceremony of Priya and Vibhu. A beautiful promise, a lifetime of togetherness.',
      celebration: 'The wait is over — today is the day! ❤️'
    },
    wedding: {
      target: '2027-02-15T00:00:00+05:30', // ← ceremony date & time (IST)
      calendarDate: '20270215',
      calendarEnd: '20270216',
      calendarTitle: 'Priya & Vibhu — Wedding Celebration',
      calendarDescription: 'The wedding celebration of Priya and Vibhu. The beginning of forever.',
      celebration: 'Forever begins today — congratulations! ❤️'
    }
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const trapFocus = (event, container) => {
    if (event.key !== 'Tab') return;
    const focusable = $$(FOCUSABLE, container).filter((el) => el.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  /* ─────────────────────────────────────────────────────────────
     HEADER — scroll state & mobile menu
     ───────────────────────────────────────────────────────────── */
  const header = $('#siteHeader');
  const menuBtn = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  let menuOpen = false;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    menuOpen = open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  };

  menuBtn.addEventListener('click', () => setMenu(!menuOpen));
  $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1180 && menuOpen) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  /* ─────────────────────────────────────────────────────────────
     SCROLL REVEALS
     ───────────────────────────────────────────────────────────── */
  const revealElements = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ─────────────────────────────────────────────────────────────
     TWO LIVE COUNTDOWNS — accurate to Asia/Kolkata (IST)
     ───────────────────────────────────────────────────────────── */
  const countCards = $$('[data-countdown]');
  let countdownTimeoutId = null;

  const renderCountdown = (card) => {
    const eventData = EVENTS[card.dataset.countdown];
    if (!eventData) return;

    const target = new Date(eventData.target).getTime();
    const now = Date.now();
    const remaining = target - now;
    const units = {
      days: $('[data-unit="days"]', card),
      hours: $('[data-unit="hours"]', card),
      minutes: $('[data-unit="minutes"]', card),
      seconds: $('[data-unit="seconds"]', card)
    };
    const status = $('[data-status]', card);

    if (remaining <= 0) {
      // Never show negative values — celebrate instead.
      Object.values(units).forEach((unit) => { if (unit) unit.textContent = '00'; });
      card.classList.add('is-celebrating');
      if (status) {
        status.hidden = false;
        status.textContent = eventData.celebration;
      }
      return;
    }

    card.classList.remove('is-celebrating');
    if (status && !status.hidden) status.hidden = true;

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (units.days) units.days.textContent = String(days).padStart(2, '0');
    if (units.hours) units.hours.textContent = String(hours).padStart(2, '0');
    if (units.minutes) units.minutes.textContent = String(minutes).padStart(2, '0');
    if (units.seconds) units.seconds.textContent = String(seconds).padStart(2, '0');
  };

  const tickCountdowns = () => {
    countCards.forEach(renderCountdown);
    // Align updates to the change of each second for a satisfying, precise tick.
    clearTimeout(countdownTimeoutId);
    const delay = 1000 - (Date.now() % 1000);
    countdownTimeoutId = setTimeout(tickCountdowns, Math.max(delay, 80));
  };
  tickCountdowns();

  /* ─────────────────────────────────────────────────────────────
     ADD TO CALENDAR — works offline, no external links
     ───────────────────────────────────────────────────────────── */
  const pad = (n) => String(n).padStart(2, '0');
  const escapeICS = (value) => String(value).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');

  const downloadCalendar = (key) => {
    const eventData = EVENTS[key];
    if (!eventData) return;
    const stamp = new Date();
    const dtstamp = `${stamp.getUTCFullYear()}${pad(stamp.getUTCMonth() + 1)}${pad(stamp.getUTCDate())}T${pad(stamp.getUTCHours())}${pad(stamp.getUTCMinutes())}${pad(stamp.getUTCSeconds())}Z`;
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Priya and Vibhu//Wedding 2027//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:priya-vibhu-${key}-2027@wedding.local`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${eventData.calendarDate}`,
      `DTEND;VALUE=DATE:${eventData.calendarEnd}`,
      `SUMMARY:${escapeICS(eventData.calendarTitle)}`,
      `DESCRIPTION:${escapeICS(eventData.calendarDescription)}`,
      'LOCATION:Venue to be announced',
      'STATUS:CONFIRMED',
      'TRANSP:OPAQUE',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Priya-Vibhu-${key === 'engagement' ? 'Engagement' : 'Wedding'}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  $$('.js-calendar').forEach((button) => {
    button.addEventListener('click', () => {
      downloadCalendar(button.dataset.calendar);
      const original = button.innerHTML;
      button.innerHTML = 'Date added to your calendar ❤';
      button.setAttribute('aria-label', 'Calendar file downloaded');
      button.disabled = true;
      setTimeout(() => {
        button.innerHTML = original;
        button.removeAttribute('aria-label');
        button.disabled = false;
      }, 2600);
    });
  });

  /* ─────────────────────────────────────────────────────────────
     GALLERY — full-screen photo viewer
     ───────────────────────────────────────────────────────────── */
  const galleryItems = $$('[data-gallery]');
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxCount = $('#lightboxCount');
  const lightboxClose = $('.lightbox__close', lightbox);
  let lightboxIndex = 0;
  let lightboxReturnFocus = null;

  const setLightboxContent = () => {
    const item = galleryItems[lightboxIndex];
    const img = $('img', item);
    if (!img) return;
    lightboxImage.src = img.currentSrc || img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightboxCount.textContent = `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
  };

  const openLightbox = (index, opener) => {
    lightboxIndex = index;
    lightboxReturnFocus = opener;
    setLightboxContent();
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    setTimeout(() => lightboxClose.focus(), 80);
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      lightbox.hidden = true;
      if (lightboxReturnFocus) lightboxReturnFocus.focus();
    }, 380);
  };

  const moveLightbox = (direction) => {
    lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
    setLightboxContent();
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index, item));
  });
  $$('[data-close]', lightbox).forEach((el) => el.addEventListener('click', closeLightbox));
  $('#lightboxPrev').addEventListener('click', () => moveLightbox(-1));
  $('#lightboxNext').addEventListener('click', () => moveLightbox(1));

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
    trapFocus(event, lightbox);
  });

  /* ─────────────────────────────────────────────────────────────
     THE SURPRISE — animated letter with floating hearts
     ───────────────────────────────────────────────────────────── */
  const surpriseModal = $('#surpriseModal');
  const openSurpriseBtn = $('#openSurprise');
  const surpriseClose = $('.modal__close', surpriseModal);
  const modalHearts = $('#modalHearts');
  let surpriseReturnFocus = null;

  const spawnHearts = (container, count) => {
    if (!container) return;
    container.textContent = '';
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'modal-heart';
      heart.textContent = '❤';
      heart.style.setProperty('--left', `${rand(3, 95)}%`);
      heart.style.setProperty('--size', `${rand(10, 24)}px`);
      heart.style.setProperty('--duration', `${rand(4.5, 9)}s`);
      heart.style.setProperty('--delay', `${rand(0, 2.8)}s`);
      heart.style.setProperty('--drift', `${rand(-50, 50)}px`);
      heart.style.setProperty('--opacity', `${rand(0.25, 0.7)}`);
      container.appendChild(heart);
    }
  };

  const openSurprise = () => {
    surpriseReturnFocus = document.activeElement;
    surpriseModal.hidden = false;
    document.body.classList.add('modal-open');
    spawnHearts(modalHearts, 20);
    requestAnimationFrame(() => surpriseModal.classList.add('is-open'));
    setTimeout(() => surpriseClose.focus(), 100);
  };

  const closeSurprise = () => {
    surpriseModal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      surpriseModal.hidden = true;
      modalHearts.textContent = '';
      if (surpriseReturnFocus) surpriseReturnFocus.focus();
    }, 380);
  };

  openSurpriseBtn.addEventListener('click', openSurprise);
  $$('[data-close]', surpriseModal).forEach((el) => el.addEventListener('click', closeSurprise));
  document.addEventListener('keydown', (event) => {
    if (surpriseModal.hidden) return;
    if (event.key === 'Escape') closeSurprise();
    trapFocus(event, surpriseModal);
  });

  /* ─────────────────────────────────────────────────────────────
     AMBIENT ROMANTIC MUSIC — generated live, starts only on click
     ───────────────────────────────────────────────────────────── */
  const musicBtn = $('#musicToggle');
  const musicState = $('#musicState');

  const createMusicEngine = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    let context = null;
    let master = null;
    let wet = null;
    let scheduler = null;
    let nextStepTime = 0;
    let step = 0;
    let playing = false;
    let fadeToken = 0;

    // Warm, romantic D-major progression (Dmaj7 · Bm7 · Gmaj7 · A7sus4)
    const chords = [
      { bass: 73.42, notes: [146.83, 185.0, 220.0, 277.18, 329.63] },
      { bass: 61.74, notes: [123.47, 146.83, 185.0, 220.0, 277.18] },
      { bass: 49.0, notes: [98.0, 123.47, 146.83, 185.0, 220.0] },
      { bass: 55.0, notes: [110.0, 146.83, 164.81, 196.0, 246.94] }
    ];
    const pattern = [1, 3, 2, 4, 3, 2, 1, 4, 2, 3, 1, 5];
    const stepDuration = 0.5;
    const stepsPerChord = 12;

    const makeImpulse = () => {
      const duration = 3.2;
      const length = Math.floor(context.sampleRate * duration);
      const impulse = context.createBuffer(2, length, context.sampleRate);
      for (let channel = 0; channel < 2; channel += 1) {
        const data = impulse.getChannelData(channel);
        for (let i = 0; i < length; i += 1) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
        }
      }
      return impulse;
    };

    const build = () => {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = 0;

      const compressor = context.createDynamicsCompressor();
      compressor.threshold.value = -20;
      compressor.knee.value = 24;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.02;
      compressor.release.value = 0.3;

      const reverb = context.createConvolver();
      reverb.buffer = makeImpulse();
      wet = context.createGain();
      wet.gain.value = 0.42;

      wet.connect(reverb);
      reverb.connect(compressor);
      master.connect(compressor);
      compressor.connect(context.destination);

      nextStepTime = context.currentTime + 0.1;
    };

    const tone = (frequency, start, duration, peak, type = 'sine', detune = 0) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      oscillator.detune.value = detune;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain);
      gain.connect(master);
      gain.connect(wet);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.05);
    };

    const pad = (chord, start) => {
      const duration = stepsPerChord * stepDuration + 1.4;
      chord.notes.slice(1).forEach((note, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const filter = context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1200;
        oscillator.type = 'sine';
        oscillator.frequency.value = note;
        oscillator.detune.value = index % 2 === 0 ? -5 : 5;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.011, start + 2.2);
        gain.gain.setValueAtTime(0.011, start + duration - 2);
        gain.gain.linearRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        gain.connect(wet);
        oscillator.start(start);
        oscillator.stop(start + duration + 0.1);
      });
      // A gentle, grounded bass note for warmth
      tone(chord.bass, start, 5.4, 0.045, 'sine');
      tone(chord.bass * 2, start, 4.2, 0.012, 'triangle', 4);
    };

    const schedule = () => {
      while (nextStepTime < context.currentTime + 0.35) {
        const chordIndex = Math.floor(step / stepsPerChord) % chords.length;
        const chord = chords[chordIndex];
        const position = step % stepsPerChord;

        if (position === 0) pad(chord, nextStepTime);

        const noteIndex = pattern[position % pattern.length] % chord.notes.length;
        const frequency = chord.notes[noteIndex] * 2;
        tone(frequency, nextStepTime, 2.6, 0.034, 'sine');
        if (position % 2 === 0) tone(frequency * 2.005, nextStepTime, 1.8, 0.008, 'triangle', 3);

        step += 1;
        nextStepTime += stepDuration;
      }
    };

    const startScheduler = () => {
      if (!context) return;
      clearInterval(scheduler);
      scheduler = setInterval(schedule, 130);
      schedule();
    };

    const fadeTo = (value, seconds) => {
      if (!master) return;
      const now = context.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.linearRampToValueAtTime(value, now + seconds);
    };

    const start = async () => {
      if (playing) return;
      if (!context) build();
      fadeToken += 1;
      const token = fadeToken;
      try {
        await context.resume();
      } catch (error) {
        return;
      }
      if (token !== fadeToken) return;
      playing = true;
      nextStepTime = context.currentTime + 0.15;
      fadeTo(0.62, 2.6);
      startScheduler();
      updateMusicUI(true);
    };

    const stop = () => {
      if (!playing) return;
      playing = false;
      fadeToken += 1;
      clearInterval(scheduler);
      fadeTo(0.0001, 1.1);
      const localContext = context;
      setTimeout(() => {
        if (!playing && localContext && localContext.state === 'running') {
          localContext.suspend().catch(() => {});
        }
      }, 1300);
      updateMusicUI(false);
    };

    const toggle = () => {
      if (playing) stop();
      else start();
    };

    return { toggle };
  };

  const updateMusicUI = (isPlaying) => {
    musicBtn.classList.toggle('is-playing', isPlaying);
    musicBtn.setAttribute('aria-pressed', String(isPlaying));
    musicBtn.setAttribute('aria-label', isPlaying ? 'Music On — pause background music' : 'Music Off — play background music');
    musicState.textContent = isPlaying ? 'On' : 'Off';
  };

  const musicEngine = createMusicEngine();
  if (musicEngine) {
    musicBtn.addEventListener('click', () => musicEngine.toggle());
  } else {
    musicBtn.addEventListener('click', () => {
      musicState.textContent = 'N/A';
      musicBtn.setAttribute('aria-label', 'Music N/A — background music is not supported in this browser');
    });
  }

  /* ─────────────────────────────────────────────────────────────
     HERO PETALS, PARTICLES & NIGHT-SKY STARS
     ───────────────────────────────────────────────────────────── */
  const buildPetals = () => {
    const container = $('#heroPetals');
    if (!container || prefersReducedMotion) return;
    const count = window.matchMedia('(max-width: 640px)').matches ? 9 : 16;
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.setProperty('--left', `${rand(-2, 102)}%`);
      petal.style.setProperty('--size', `${rand(7, 16)}px`);
      petal.style.setProperty('--duration', `${rand(15, 28)}s`);
      petal.style.setProperty('--delay', `${rand(-26, -2)}s`);
      petal.style.setProperty('--drift', `${rand(-90, 110)}px`);
      petal.style.setProperty('--opacity', `${rand(0.32, 0.68).toFixed(2)}`);
      container.appendChild(petal);
    }
  };

  const buildParticles = () => {
    const container = $('#heroParticles');
    if (!container || prefersReducedMotion) return;
    const count = window.matchMedia('(max-width: 640px)').matches ? 12 : 22;
    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement('span');
      spark.className = 'spark';
      spark.style.setProperty('--left', `${rand(2, 98)}%`);
      spark.style.setProperty('--top', `${rand(5, 95)}%`);
      spark.style.setProperty('--size', `${rand(2, 5)}px`);
      spark.style.setProperty('--duration', `${rand(3.5, 8)}s`);
      spark.style.setProperty('--delay', `${rand(0, 6)}s`);
      spark.style.setProperty('--opacity', `${rand(0.35, 0.9).toFixed(2)}`);
      container.appendChild(spark);
    }
  };

  const buildStars = () => {
    const container = $('#surpriseStars');
    if (!container || prefersReducedMotion) return;
    for (let i = 0; i < 38; i += 1) {
      const star = document.createElement('span');
      star.className = 'surprise__star';
      star.style.setProperty('--left', `${rand(1, 99)}%`);
      star.style.setProperty('--top', `${rand(4, 96)}%`);
      star.style.setProperty('--size', `${rand(1, 2.6)}px`);
      star.style.setProperty('--duration', `${rand(3, 7.5)}s`);
      star.style.setProperty('--delay', `${rand(0, 7)}s`);
      star.style.setProperty('--opacity', `${rand(0.25, 0.8).toFixed(2)}`);
      container.appendChild(star);
    }
  };

  const buildFinaleHearts = () => {
    const container = $('#finaleHearts');
    if (!container || prefersReducedMotion) return;
    for (let i = 0; i < 16; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'finale__heart-float';
      heart.textContent = '❤';
      heart.style.setProperty('--left', `${rand(2, 96)}%`);
      heart.style.setProperty('--size', `${rand(8, 18)}px`);
      heart.style.setProperty('--duration', `${rand(17, 32)}s`);
      heart.style.setProperty('--delay', `${rand(-32, -1)}s`);
      heart.style.setProperty('--drift', `${rand(-50, 50)}px`);
      heart.style.setProperty('--opacity', `${rand(0.15, 0.42).toFixed(2)}`);
      container.appendChild(heart);
    }
  };

  buildPetals();
  buildParticles();
  buildStars();
  buildFinaleHearts();

  /* ─────────────────────────────────────────────────────────────
     SMALL DELIGHTS — image load polish
     ───────────────────────────────────────────────────────────── */
  $$('img').forEach((img) => {
    if (img.complete) {
      img.classList.add('is-loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    }
  });
})();
