// Computer Architecture Study Guide - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

function initApp() {
    // Set up tab navigation
    setupTabNavigation();

    // Load progress from localStorage
    loadProgress();

    // Populate dashboard
    populateDashboard();

    // Load and populate all sections
    loadAllSections();

    // Set up practice problem interactions
    setupPracticeInteractions();

    // Update current year in footer if needed
    updateFooter();

    // Initialize dark/light toggle
    initThemeToggle();
}

// ... rest of the existing functions ...

function initThemeToggle() {
    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'toggle-theme-btn';
    toggleBtn.innerHTML = '🌓'; // moon/sun icon
    toggleBtn.title = 'Toggle dark/light mode';
    document.body.appendChild(toggleBtn);

    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-theme');
        toggleBtn.innerHTML = '☀️'; // sun icon for dark mode (to switch to light)
    } else {
        document.body.classList.remove('dark-theme');
        toggleBtn.innerHTML = '🌓'; // moon icon for light mode
    }

    // Toggle theme when button is clicked
    toggleBtn.addEventListener('click', function() {
        const isDark = document.body.classList.toggle('dark-theme');
        if (isDark) {
            toggleBtn.innerHTML = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            toggleBtn.innerHTML = '🌓';
            localStorage.setItem('theme', 'light');
        }
    });
}

// ... rest of the existing functions ...