(() => {
  const root = 'img/rooms';
  const details = new Set(['walkway', 'scan']);
  const englishResidents = new Set(['courtyard', 'hall', 'bath', 'garage']);
  const comparisons = [];

  function build(container) {
    const key = container.dataset.room;
    container.innerHTML = `<div class="room-frame">
      <img class="room-before" alt=""><img class="room-after" alt="">
      <img class="room-person" alt="" hidden><span class="room-divider" aria-hidden="true"></span>
    </div><div class="room-control"><button type="button" class="before-button"></button>
      <input type="range" min="0" max="100" step="1">
      <button type="button" class="after-button"></button></div>`;
    const frame = container.querySelector('.room-frame');
    const [before, after, person] = frame.querySelectorAll('img');
    const range = container.querySelector('input');
    const [beforeButton, afterButton] = container.querySelectorAll('button');
    let lang, text, labels, resident;
    range.value = container.dataset.start;
    for (const img of [before, after, person]) {
      img.draggable = false;
      if (key !== 'courtyard') img.loading = 'lazy';
    }
    function render() {
      const value = Number(range.value);
      frame.style.setProperty('--after', value + '%');
      frame.dataset.endpoint = String(value === 100 || value === 0);
      const state = value < 25 ? 'before' : value > 75 ? 'after' : null;
      person.hidden = !resident || !state;
      if (!person.hidden) {
        const url = root + '/' + lang + '/' + key + '-' + state + '.webp';
        if (person.getAttribute('src') !== url) person.src = url;
        person.style.opacity = String(state === 'before' ? (25-value)/25 : (value-75)/25);
        person.alt = labels[state === 'before' ? 1 : 2];
      }
      range.setAttribute('aria-valuetext', afterButton.textContent + ' ' + value + '%');
    }
    function setLanguage(language) {
      lang = language;
      text = window.EverhomeRoomText[lang];
      labels = text.rooms[key];
      resident = !details.has(key) && (lang !== 'en' || englishResidents.has(key));
      const stem = root + '/shared/' + key + (details.has(key) ? '' : '-empty');
      before.src = stem + '-before.webp';
      after.src = key === 'scan' ? root + '/shared/tub-outline.svg' : stem + '-after.webp';
      before.alt = labels[1];
      after.alt = labels[2];
      const [left, right] = key === 'scan' ? text.scanControls : [text.before, text.after];
      beforeButton.textContent = left;
      afterButton.textContent = right;
      frame.dataset.before = text.before;
      frame.dataset.after = text.after;
      range.setAttribute('aria-label', labels[0]);
      render();
    }
    function move(event) {
      const bounds = frame.getBoundingClientRect();
      range.value = Math.round(100*(event.clientX-bounds.left)/bounds.width);
      render();
    }
    frame.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      frame.setPointerCapture(event.pointerId);
      move(event);
    });
    frame.addEventListener('pointermove', event => {
      if (frame.hasPointerCapture(event.pointerId)) move(event);
    });
    beforeButton.onclick = () => { range.value = 0; render(); };
    afterButton.onclick = () => { range.value = 100; render(); };
    range.addEventListener('input', render);
    return setLanguage;
  }

  document.querySelectorAll('.room-comparison').forEach(el => comparisons.push(build(el)));
  window.setEverhomeRoomLanguage = lang => {
    comparisons.forEach(change => change(lang));
    for (const option of document.querySelectorAll('[data-preview]')) {
      const room = option.dataset.preview;
      const shared = details.has(room) || (lang === 'en' && !englishResidents.has(room));
      const file = shared && !details.has(room) ? room + '-empty-before' : room + '-before';
      option.querySelector('img').src = root + '/' + (shared ? 'shared' : lang) + '/' + file + '.webp';
    }
  };
})();
