const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const shareButton = document.querySelector('#share-button');
const toast = document.querySelector('#toast');
const savedTheme = localStorage.getItem('link-page-theme');

if (savedTheme === 'light' || savedTheme === 'dark') {
  root.dataset.theme = savedTheme;
}

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = nextTheme;
  localStorage.setItem('link-page-theme', nextTheme);
});

document.querySelectorAll('.accordion__trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const accordion = trigger.closest('.accordion');
    const isOpen = accordion.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
});

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

async function copyCurrentUrl() {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(window.location.href);
    return;
  }

  const input = document.createElement('textarea');
  input.value = window.location.href;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  document.execCommand('copy');
  input.remove();
}

shareButton.addEventListener('click', async () => {
  const shareData = {
    title: document.title,
    text: 'Confira todos os meus links!',
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await copyCurrentUrl();
    showToast('Link copiado!');
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Não foi possível compartilhar');
  }
});

document.querySelector('#current-year').textContent = new Date().getFullYear();

async function prepareServicesMascot(container) {
  const seenKey = 'link-page-services-mascot-seen';
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  const canShow = () => !motionPreference.matches && (isReload || !localStorage.getItem(seenKey));
  if (!canShow()) return;

  let src = container.dataset.mascot;
  let objectUrl;
  if (window.location.protocol !== 'file:') {
    try {
      const response = await fetch(src);
      if (!response.ok) return;
      objectUrl = URL.createObjectURL(await response.blob());
      src = objectUrl;
    } catch {
      return;
    }
  }

  const image = new Image(540, 380);
  image.alt = '';
  image.className = 'services-mascot';

  function finish() {
    container.classList.remove('is-showing-mascot');
    image.remove();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    window.removeEventListener('pagehide', finish);
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .75) return;
    observer.disconnect();

    image.addEventListener('load', () => {
      if (!canShow()) {
        finish();
        return;
      }
      localStorage.setItem(seenKey, '1');
      image.addEventListener('animationend', finish, { once: true });
      window.addEventListener('pagehide', finish, { once: true });
      container.append(image);
      container.classList.add('is-showing-mascot');
    }, { once: true });
    image.addEventListener('error', finish, { once: true });
    image.src = src;
  }, { rootMargin: '0px 0px -75px', threshold: .75 });

  observer.observe(container);
}

const recentServices = document.querySelector('.recent-services[data-mascot]');
if (recentServices) prepareServicesMascot(recentServices);
