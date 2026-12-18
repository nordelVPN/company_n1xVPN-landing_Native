const root = document.documentElement;
root.dataset.theme = 'dark';
root.style.colorScheme = 'dark';
document.querySelectorAll('[data-theme-toggle]').forEach((el) => el.remove());
