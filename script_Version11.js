const menuBtn = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const links = document.querySelectorAll('#sidebar nav a');
const sections = document.querySelectorAll('main section');

// Sidebar mobile toggle
if (menuBtn && sidebar) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

// Close sidebar on click outside (mobile)
document.addEventListener('click', (e) => {
  if (
    window.innerWidth < 700 &&
    sidebar.classList.contains('open') &&
    !sidebar.contains(e.target) &&
    (!menuBtn || !menuBtn.contains(e.target))
  ) {
    sidebar.classList.remove('open');
  }
});

function showSection(id) {
  sections.forEach(sec => {
    sec.style.display = (sec.id === id) ? '' : 'none';
  });
  links.forEach(link => {
    if (link.getAttribute('href').substring(1) === id) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  if (id === 'snake' && typeof window.initSnake === 'function') {
    window.initSnake();
  }
  if (id === 'notes' && typeof window.initStickyNotes === 'function') {
    window.initStickyNotes();
  }
  if (id === 'agenda' && typeof window.initAgenda === 'function') {
    window.initAgenda();
  }
}

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const id = this.getAttribute('href').substring(1);
    showSection(id);
    if (window.innerWidth < 700 && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
    }
  });
});

window.addEventListener('DOMContentLoaded', () => {
  showSection('dashboard');
});