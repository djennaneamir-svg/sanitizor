// Application Router
function router() {
  const hash = window.location.hash || '#home';
  const [path, query] = hash.split('?');
  const appDiv = document.getElementById('app');

  // Update Nav
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.remove('active');
    if(el.getAttribute('href') === hash) el.classList.add('active');
  });

  // Render View
  switch(path) {
    case '#home':
      appDiv.innerHTML = getHomeView();
      break;
    case '#search':
      appDiv.innerHTML = getSearchView(query);
      break;
    case '#profile':
      appDiv.innerHTML = getProfileView(query);
      break;
    case '#onboarding':
      appDiv.innerHTML = getOnboardingView();
      break;
    default:
      appDiv.innerHTML = '<div style="padding:100px;text-align:center"><h2>404 - Page Introuvable</h2></div>';
  }

  // Scroll to top on route change
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Listeners
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
