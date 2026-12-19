const cfg = window.AWARDS_CONFIG || {};
const ready = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
  !cfg.SUPABASE_URL.includes('YOUR_'));
const grid = document.getElementById('screenGrid');
const refreshButton = document.getElementById('refresh');
let sb = null;
let refreshTimer = null;
let channel = null;
let loading = false;

function showMessage(message) {
  grid.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'empty';
  el.textContent = message;
  grid.appendChild(el);
}

let allRows = [];
let pageIndex = 0;
let lastSignature = '';
let renderedSignature = null;
let pageTimer = null;
const PHOTOS_PER_PAGE = 6;

function renderPage() {
  const pageCount = Math.max(1, Math.ceil(allRows.length / PHOTOS_PER_PAGE));
  if (pageIndex >= pageCount) pageIndex = 0;
  const rows = allRows.slice(pageIndex * PHOTOS_PER_PAGE, (pageIndex + 1) * PHOTOS_PER_PAGE);
  const fragment = document.createDocumentFragment();

  rows.forEach((row, index) => {
    const url = row.public_url || row.photo_url;
    if (!url) return;
    const card = document.createElement('figure');
    card.className = `photo-card photo-enter`;
    card.dataset.photoId = String(row.id ?? url);
    card.style.animationDelay = `${Math.min(index * 75, 500)}ms`;

    // Soft, enlarged backdrop fills the frame while the original photo remains
    // fully visible in front (especially important for portrait uploads).
    const backdrop = document.createElement('img');
    backdrop.className = 'photo-backdrop';
    backdrop.src = url;
    backdrop.alt = '';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.loading = 'eager';

    const img = document.createElement('img');
    img.className = 'photo-foreground';
    img.src = url;
    img.alt = 'Guest event photograph';
    img.loading = 'eager';
    img.onload = () => {
      if (img.naturalWidth > img.naturalHeight) card.classList.add('landscape-upload');
    };
    img.onerror = () => {
      console.error('Could not load event photo:', url);
      card.classList.add('photo-unavailable');
    };

    const name = document.createElement('figcaption');
    name.className = 'photo-name';
    name.textContent = (row.guest_name || '').trim();
    card.append(backdrop, img, name);
    fragment.appendChild(card);
  });

  if (!rows.length) {
    showMessage('Your event photographs will appear here as guests share their moments.');
    return;
  }
  grid.classList.add('cinematic-grid');
  grid.replaceChildren(fragment);
}

function render(rows) {
  allRows = rows || [];
  renderPage();
}

async function load() {
  if (!ready) {
    showMessage('Supabase is not configured. Check the project URL and publishable key in config.js.');
    return;
  }
  if (loading) return;
  loading = true;
  if (refreshButton) refreshButton.disabled = true;

  try {
    const { data, error } = await sb
      .from('award_photos')
      .select('id,public_url,photo_url,guest_name,created_at')
      .order('created_at', { ascending: false })
      .limit(24);

    if (error) throw error;
    const rows = data || [];
    const signature = rows.map(row => String(row.id ?? row.public_url ?? row.photo_url)).join('|');
    if (signature !== lastSignature) {
      lastSignature = signature;
      pageIndex = 0;
    }
    if (signature !== renderedSignature) { render(rows); renderedSignature = signature; }
  } catch (error) {
    console.error('Live gallery refresh failed:', error);
    showMessage('Could not load the live gallery: ' + (error.message || 'Check Supabase access and internet connection.'));
  } finally {
    loading = false;
    if (refreshButton) refreshButton.disabled = false;
  }
}

document.getElementById('fullscreen')?.addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});
refreshButton?.addEventListener('click', load);

// Rotate through the live gallery in cinematic 6-photo scenes.
pageTimer = window.setInterval(() => {
  const pageCount = Math.ceil(allRows.length / PHOTOS_PER_PAGE);
  if (pageCount > 1) {
    pageIndex = (pageIndex + 1) % pageCount;
    renderPage();
  }
}, 9000);

if (ready) {
  sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  load();

  // Realtime gives near-instant updates. Polling is a fallback in case the
  // Supabase Realtime publication is not enabled or a websocket disconnects.
  channel = sb.channel('live-awards-wall')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'award_photos' }, load)
    .subscribe((status) => {
      console.info('Live photo wall realtime status:', status);
    });

  refreshTimer = window.setInterval(load, 5000);
}
