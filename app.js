(function () {
  const STORAGE_KEY = 'learn2swim_checkpoints_v1';

  // Hydrate dark-mode diagrams from assets/img_*.js
  if (window.SWIM_IMAGES) {
    document.querySelectorAll('img[data-img]').forEach((img) => {
      const key = img.dataset.img;
      if (window.SWIM_IMAGES[key]) {
        img.src = window.SWIM_IMAGES[key];
      }
    });
  }

  const boxes = Array.from(document.querySelectorAll('input[data-chk]'));
  const progressText = document.getElementById('progressText');
  const progressFill = document.getElementById('progressFill');
  const resetBtn = document.getElementById('resetBtn');

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function updateUI() {
    const coreBoxes = boxes.filter((b) => !b.closest('.chk-list.opt'));
    const doneCore = coreBoxes.filter((b) => b.checked).length;
    progressText.textContent = `${doneCore} / ${coreBoxes.length} core checkpoints`;
    progressFill.style.width = `${coreBoxes.length ? (doneCore / coreBoxes.length) * 100 : 0}%`;

    document.querySelectorAll('article.session').forEach((sec) => {
      const secBoxes = Array.from(sec.querySelectorAll('input[data-chk]'));
      const allDone = secBoxes.length > 0 && secBoxes.every((b) => b.checked);
      sec.classList.toggle('done', allDone);
    });
  }

  const state = loadState();
  boxes.forEach((box) => {
    box.checked = Boolean(state[box.dataset.chk]);
    box.addEventListener('change', () => {
      state[box.dataset.chk] = box.checked;
      saveState(state);
      updateUI();
    });
  });

  resetBtn.addEventListener('click', () => {
    if (!confirm('Reset all checked swim checkpoints?')) return;
    boxes.forEach((box) => {
      box.checked = false;
    });
    saveState({});
    updateUI();
  });

  updateUI();
})();
