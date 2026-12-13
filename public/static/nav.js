const reduced = matchMedia('(prefers-reduced-motion: reduce)');

async function navigate(url, push) {
  let response;
  try {
    response = await fetch(url, { headers: { accept: 'text/html' } });
  } catch {
    location.href = url;
    return;
  }
  if (!response.ok) {
    location.href = url;
    return;
  }

  const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
  const main = document.querySelector('main');
  const nav = document.querySelector('header nav');
  const nextMain = doc.querySelector('main');
  const nextNav = doc.querySelector('header nav');

  if (!main || !nav || !nextMain || !nextNav) {
    location.href = url;
    return;
  }

  const apply = () => {
    main.replaceWith(nextMain);
    nav.replaceChildren(...nextNav.childNodes);
    document.title = doc.title;

    const canonical = doc.querySelector('link[rel="canonical"]');
    const current = document.querySelector('link[rel="canonical"]');
    if (canonical && current) current.setAttribute('href', canonical.getAttribute('href'));

    if (push) history.pushState(null, '', url);
    scrollTo(0, 0);
    nextMain.tabIndex = -1;
    nextMain.focus({ preventScroll: true });
    document.dispatchEvent(new Event('page:load'));
  };

  if (document.startViewTransition && !reduced.matches) document.startViewTransition(apply);
  else apply();
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest('a');
  if (!link || link.target || link.hasAttribute('download')) return;

  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return;

  event.preventDefault();
  navigate(url.href, true);
});

addEventListener('popstate', () => navigate(location.href, false));
