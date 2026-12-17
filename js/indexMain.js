// SEPARATE lists: Premium and Basic each have their own order.
// Prev / Next only moves inside the list of the design you opened.
const demoLists = {
  // WEDDING: magdagdag ng design sa premium o basic, isang linya lang.
  // url = pangalan ng page, image = pangalan ng picture sa images/ (walang .webp)
  premium: [
    { name: 'Passport Style', category: 'wedding', url: 'wed-passport-prem', image: 'pass' },
    { name: 'Magazine Style', category: 'wedding', url: 'wed-magazine-prem', image: 'mag' },
    { name: 'Newspaper Style', category: 'wedding', url: 'wed-news-prem', image: 'news' },
    { name: 'Classic Style', category: 'wedding', url: 'wed-classic-prem', image: 'class' }
  ],
  basic: [
    { name: 'Passport Wedding Basic', category: 'wedding', url: 'wed-passport-basic', image: 'pass-basic' },
    { name: 'Magazine Style Basic', category: 'wedding', url: 'wed-magazine-basic', image: 'mag-basic' },
    { name: 'Newspaper Style Basic', category: 'wedding', url: 'wed-news-basic', image: 'news-basic' },
    { name: 'Classic Style Basic', category: 'wedding', url: 'wed-classic-basic', image: 'class-basic' }
  ],
  // BIRTHDAY & OTHER CELEBRATIONS
  // Magdagdag ng design: isang linya lang dito. Dapat magkapareho ang
  // pangalan ng page (url.html) at ng picture (images/url.webp).
  celebration: [
    { name: 'Baby Girl 1st birthday',type: 'Birthday', category: '1st birthday', url: 'enchanted-first-birthday-fairytale', image: 'fairy1_tumb'},
    { name: 'Baby Boy 1st birthday', type: 'Birthday', category: '1st birthday', url: '1st-birthday-Roblox', image:'rob1_tumb' },
    { name: 'Debut 18th birthday', type: 'Birthday', category: '18th birthday',   url: '18th-birthday-sample1', image:'18th-birthday-sample1_tumb'},
    { name: 'Milestone Birthday',   type: 'Birthday', category: '50th birthday', url: '50th-birthday-sample1', image:'50th-birthday-sample1_tumb'}
  ]
};

// Gumawa ng birthday cards mula sa listahan sa itaas
document.getElementById('celebrationChoices').innerHTML = demoLists.celebration.map((d, i) => `
      <article class="design-choice group rounded-xl border-2 border-parchment bg-paper p-3 shadow-sm transition hover:-translate-y-1 hover:border-gold" data-demo="${i}" data-category="${d.category}" data-tier="celebration">
        <button type="button" data-action="popup" data-tier="celebration" data-demo="${i}" class="block w-full text-left" aria-label="Preview ${d.name} in a pop-up">
          <div class="aspect-[9/13] rounded-lg overflow-hidden bg-cover bg-center"
				style="background-image: url('images/${d.image}.webp');">
			   </div>
			  <span class="block mt-2 text-xs font-semibold">${d.name}</span>
          <span class="text-[10px] text-charcoal/60">${d.type} Invitation • ₱1,500</span>
        </button>
        <div class="mt-3 grid grid-cols-1 lg:grid-cols-2 gap-1.5">
          <button type="button" data-action="popup" data-tier="celebration" data-demo="${i}" class="inline-flex w-full min-w-0 items-center justify-center gap-1.5 px-2 py-2 text-center leading-tight bg-charcoal text-parchment text-[10px] uppercase tracking-wider font-semibold rounded hover:bg-terracotta transition-colors"><i class="fa-regular fa-window-restore"></i> Pop-up</button>
          <a href="${d.url}" target="_blank" rel="noopener" class="inline-flex w-full min-w-0 items-center justify-center gap-1.5 px-2 py-2 text-center leading-tight border border-charcoal/30 text-charcoal text-[10px] uppercase tracking-wider font-semibold rounded hover:border-gold hover:text-gold-dark transition-colors"><i class="fa-solid fa-arrow-up-right-from-square"></i> New tab</a>
        </div>
      </article>`).join('');

// Wedding <-> Birthday & Celebrations
document.querySelectorAll('.occasion-btn').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.occasion-btn').forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      item.classList.toggle('bg-charcoal', active);
      item.classList.toggle('text-white', active);
      item.classList.toggle('bg-paper', !active);
      item.classList.toggle('text-charcoal', !active);
    });
    const wedding = button.dataset.occasion === 'wedding';
    document.getElementById('weddingSection').hidden = !wedding;
    document.getElementById('celebrationSection').hidden = wedding;
  });
});

// Gumawa ng wedding cards mula sa listahan sa itaas
document.getElementById('designChoices').innerHTML = ['premium', 'basic'].map((tier) => demoLists[tier].map((d, i) => `
      <article class="design-choice group rounded-xl border-2 border-parchment bg-paper p-3 shadow-sm transition hover:-translate-y-1 hover:border-gold" data-demo="${i}" data-category="wedding" data-tier="${tier}">
        <button type="button" data-action="popup" data-tier="${tier}" data-demo="${i}" class="block w-full text-left" aria-label="Preview ${d.name} in a pop-up">
          <div class="aspect-[9/13] rounded-lg overflow-hidden bg-cover bg-center"
				style="background-image: url('images/${d.image}.webp');">
			   </div>
			  <span class="block mt-2 text-xs font-semibold">${d.name}</span>
          <span class="text-[10px] text-charcoal/60">Wedding Invitation • ${tier === 'premium' ? '₱2,499' : '₱999'}</span>
        </button>
        <div class="mt-3 grid grid-cols-1 lg:grid-cols-2 gap-1.5">
          <button type="button" data-action="popup" data-tier="${tier}" data-demo="${i}" class="inline-flex w-full min-w-0 items-center justify-center gap-1.5 px-2 py-2 text-center leading-tight bg-charcoal text-parchment text-[10px] uppercase tracking-wider font-semibold rounded hover:bg-terracotta transition-colors"><i class="fa-regular fa-window-restore"></i> Pop-up</button>
          <a href="${d.url}" target="_blank" rel="noopener" class="inline-flex w-full min-w-0 items-center justify-center gap-1.5 px-2 py-2 text-center leading-tight border border-charcoal/30 text-charcoal text-[10px] uppercase tracking-wider font-semibold rounded hover:border-gold hover:text-gold-dark transition-colors"><i class="fa-solid fa-arrow-up-right-from-square"></i> New tab</a>
        </div>
      </article>`).join('')).join('');

const modal = document.getElementById('previewModal');
const modalFrame = document.getElementById('previewModalFrame');
const modalTitle = document.getElementById('previewModalTitle');
const modalNewTab = document.getElementById('previewNewTab');
const modalLoader = document.getElementById('previewLoader');
const designCards = Array.from(document.querySelectorAll('#designChoices .design-choice'));
const designFilters = Array.from(document.querySelectorAll('.design-filter'));
let currentIndex = 0;
let currentTier = 'premium';
let lastTrigger = null;
let activeTier = 'premium';
let activeCategory = 'all';

function applyDesignFilters() {
  designCards.forEach((card) => {
    card.hidden = card.dataset.tier !== activeTier ||
      (activeCategory !== 'all' && card.dataset.category !== activeCategory);
  });
}

function loadPreview(tier, index) {
  const demo = (demoLists[tier] || [])[index];
  if (!demo) return;
  currentTier = tier;
  currentIndex = index;
  modalTitle.textContent = demo.name;
  modalLoader.classList.remove('hidden');
  modalFrame.removeAttribute('srcdoc');
  modalFrame.src = demo.url;
  modalNewTab.href = demo.url;
}

function openPreview(tier, index, trigger) {
  lastTrigger = trigger || null;
  loadPreview(tier, index);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('previewClose').focus();
}

function closePreview() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  // Unload the page so its background music stops playing.
  modalFrame.removeAttribute('srcdoc');
  modalFrame.src = 'about:blank';
  if (lastTrigger) lastTrigger.focus();
}

function stepPreview(direction) {
  // Only the designs of the SAME tier (Basic or Premium) as the open preview
  const list = demoLists[currentTier];
  const visible = list.map((d, i) => i).filter(i => list[i].url && (activeCategory === 'all' || list[i].category === activeCategory));
  if (!visible.length) return;
  let pos = visible.indexOf(currentIndex);
  if (pos === -1) pos = 0;
  loadPreview(currentTier, visible[(pos + direction + visible.length) % visible.length]);
}

modalFrame.addEventListener('load', () => {
  if (modalFrame.getAttribute('src') !== 'about:blank') {
    modalLoader.classList.add('hidden');
  }
});

document.querySelectorAll('[data-action="popup"]').forEach((button) => {
  button.addEventListener('click', () => openPreview(button.dataset.tier, Number(button.dataset.demo), button));
});
document.getElementById('previewClose').addEventListener('click', closePreview);
document.getElementById('previewPrev').addEventListener('click', () => stepPreview(-1));
document.getElementById('previewNext').addEventListener('click', () => stepPreview(1));

document.addEventListener('keydown', (e) => {
  if (modal.classList.contains('hidden')) return;
  if (e.key === 'Escape') { closePreview(); return; }
  if (e.key === 'ArrowLeft') stepPreview(-1);
  if (e.key === 'ArrowRight') stepPreview(1);
  if (e.key === 'Tab') {
    const focusable = Array.from(modal.querySelectorAll('button, a[href], iframe')).filter(el => !el.classList.contains('hidden') && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

designFilters.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    designFilters.forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      item.classList.toggle('bg-charcoal', active);
      item.classList.toggle('text-white', active);
      item.classList.toggle('shadow-sm', active);
      item.classList.toggle('bg-paper', !active);
      item.classList.toggle('border', !active);
      item.classList.toggle('border-parchment', !active);
    });
    activeCategory = filter;
    applyDesignFilters();
  });
});

// Premium (₱2,499) / Basic (₱999) toggle
const tierNotes = {
  premium: 'Premium designs include the video link, background music, expanded gallery and integrated RSVP.',
  basic: 'Basic designs include the entourage, 5-photo gallery, Google navigation, countdown, timeline and simple RSVP.'
};
document.querySelectorAll('.tier-btn').forEach((button) => {
  button.addEventListener('click', () => {
    activeTier = button.dataset.tier;
    document.querySelectorAll('.tier-btn').forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      item.classList.toggle('bg-charcoal', active);
      item.classList.toggle('text-white', active);
      item.classList.toggle('text-charcoal', !active);
    });
    document.getElementById('tierNote').textContent = tierNotes[activeTier];
    applyDesignFilters();
  });
});
applyDesignFilters();

// Open Wax Seal Overlay in Simulator
function openInvitation() {
  const overlay = document.getElementById('waxOverlay');
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 700);
}

// Toggle Audio Player Demo
let isPlaying = false;
function toggleAudioDemo() {
  const btnIcon = document.getElementById('audioIcon');
  isPlaying = !isPlaying;
  if (isPlaying) {
    btnIcon.className = 'fa-solid fa-pause';
  } else {
    btnIcon.className = 'fa-solid fa-play';
  }
}

// Submit Demo RSVP
function submitDemoRsvp() {
  const name = document.getElementById('demoName').value;
  const msg = document.getElementById('demoMsg');
  if (name.trim() === '') {
    msg.textContent = 'Please enter your name first.';
    msg.classList.remove('hidden');
  } else {
    msg.textContent = 'Thank you, ' + name + '! RSVP successfully saved.';
    msg.classList.remove('hidden');
  }
}

// Quote Estimator Logic
function calculateQuote() {
  const packagePrice = parseInt(document.getElementById('calcPackage').value);
  let total = packagePrice;

  if (document.getElementById('addonDomain').checked) total += 850;
  if (document.getElementById('addonHosting').checked) total += 500;
  if (document.getElementById('addonRush').checked) total += 1000;

  document.getElementById('totalPrice').textContent = '₱' + total.toLocaleString();
  return total;
}

// ================= GOOGLE FORM SUBMISSION =================
// 1) Gumawa ng Google Form na may 5 questions:
//    Name (Short answer), Email (Short answer),
//    Choose Package Base (Dropdown/Multiple choice),
//    Optional Custom Add-Ons (Checkboxes),
//    Ang options ng Package at Add-ons ay dapat EXACT na kapareho ng text sa website:
//      Package:
//        Basic Wedding Package — ₱999 (Promo)
//        Premium Wedding Package — ₱2,499
//        Custom Event / Birthday / Baptism — ₱1,500
//      Add-ons:
//        Custom Domain (.com / .ph name) +₱850
//        Extra 1-Month Hosting Extension +₱500
//        24-Hour Express Rush Turnaround +₱1000
// 2) Open the form > ⋮ > "Get pre-filled link" > fill dummy values > Get link
//    Kopyahin ang entry.XXXXXXXXX ng bawat field sa ibaba.
// 3) Palitan ang FORM_ID ng ID mula sa form URL: /forms/d/e/<FORM_ID>/viewform
const GOOGLE_FORM = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSdkN7y9FQN6_iItgiX2fTv2wZInhX-6hQ4yL0135tTLNaO8hg/formResponse',
  fields: {
    name:    'entry.1646037108',
    email:   'entry.932995341',
    packages: 'entry.1883453738',
    addons:  'entry.802982249',
    total:   'entry.972914475'  // <-- ilagay dito ang entry ID ng bagong "Total" question
  }
};
const inqForm = document.getElementById('inquiryForm');
const inqSuccess = document.getElementById('inqSuccess');
const inqError = document.getElementById('inqError');
const inqSubmit = document.getElementById('inqSubmit');

function showInqError(msg) {
  inqError.textContent = msg;
  inqError.classList.remove('hidden');
}

inqForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  inqError.classList.add('hidden');

  const name = document.getElementById('inqName').value.trim();
  const email = document.getElementById('inqEmail').value.trim();
  if (!name) return showInqError('Please enter your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showInqError('Please enter a valid email address.');

  // "Choose Package Base" -> sends the selected option's exact text
  const pkgSelect = document.getElementById('calcPackage');
  const packageText = pkgSelect.options[pkgSelect.selectedIndex].text.trim();

  // "Optional Custom Add-Ons" -> sends each checked add-on's exact label text
  const addons = ['addonDomain', 'addonHosting', 'addonRush']
    .map(id => document.getElementById(id))
    .filter(cb => cb.checked)
    .map(cb => cb.closest('label').innerText.replace(/\s+/g, ' ').trim());

  const data = new FormData();
  data.append(GOOGLE_FORM.fields.name, name);
  data.append(GOOGLE_FORM.fields.email, email);
  data.append(GOOGLE_FORM.fields.packages, packageText);
  // Checkbox question: same entry ID appended once per checked add-on
  addons.forEach(a => data.append(GOOGLE_FORM.fields.addons, a));
  // "Total" -> estimated investment, e.g. "₱3,349"
  data.append(GOOGLE_FORM.fields.total, '₱' + calculateQuote().toLocaleString());

  inqSubmit.disabled = true;
  const originalLabel = inqSubmit.textContent;
  inqSubmit.textContent = 'Sending…';

  try {
    // no-cors: Google Forms doesn't return CORS headers, so the response is opaque.
    // If the request leaves the browser without a network error, treat it as sent.
    await fetch(GOOGLE_FORM.action, { method: 'POST', mode: 'no-cors', body: data });
    inqForm.classList.add('hidden');
    inqSuccess.classList.remove('hidden');
  } catch (err) {
    showInqError('Sorry, something went wrong. Please check your connection and try again.');
  } finally {
    inqSubmit.disabled = false;
    inqSubmit.textContent = originalLabel;
  }
});

document.getElementById('inqReset').addEventListener('click', () => {
  inqForm.reset();
  inqSuccess.classList.add('hidden');
  inqForm.classList.remove('hidden');
});

// ================= COPY PROTECTION =================
(function () {
  const isField = (el) => el && el.closest && el.closest('input, textarea, select');
  const block = (e) => { if (!isField(e.target)) e.preventDefault(); };

  // Block copy, cut, right-click menu, text selection start, and dragging
  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach((evt) =>
    document.addEventListener(evt, block)
  );

  // Block copy/cut even from form fields' content leaking out via the clipboard
  document.addEventListener('copy', (e) => {
    if (e.clipboardData) e.clipboardData.setData('text/plain', '');
    e.preventDefault();
  });

  // Block common shortcuts: Ctrl/Cmd + C, X, A, U, S, P and F12 / DevTools combos
  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const inField = isField(e.target);

    if (mod && ['c', 'x', 'a'].includes(key) && !inField) return e.preventDefault();
    if (mod && ['u', 's', 'p'].includes(key)) return e.preventDefault();
    if (e.key === 'F12') return e.preventDefault();
    if (mod && e.shiftKey && ['i', 'j', 'c'].includes(key)) return e.preventDefault();
  });

  // Clear any selection that somehow appears outside form fields
  document.addEventListener('mouseup', () => {
    const active = document.activeElement;
    if (!isField(active)) {
      const sel = window.getSelection();
      if (sel && sel.rangeCount) sel.removeAllRanges();
    }
  });
})();
