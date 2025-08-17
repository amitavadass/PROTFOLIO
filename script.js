document.addEventListener('DOMContentLoaded', function () {
  
  // --- Typed.js Initialization ---
  if (document.getElementById('typed-text')) {
    var typed = new Typed('#typed-text', {
      strings: [
        'Java Developer.',
        'Web Enthusiast.',
        'AI Explorer.',
        'Problem Solver.',
        'Flutter Developer.'
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true
    });
  }

  // --- Theme Switcher Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const currentTheme = localStorage.getItem('theme');

  // Function to set the theme
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    // Update icon based on theme
    if (theme === 'dark') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  };

  // On page load, check for saved theme
  if (currentTheme) {
    setTheme(currentTheme);
  } else {
    // Default to light theme if no theme is saved
    setTheme('light');
  }

  // Add click event listener to the toggle button
  themeToggleBtn.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
});