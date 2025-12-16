const toggleBtn = document.querySelector('#toggleTheme');
const toggleBtnImage = document.querySelector('#toggleTheme img');
const savedColorScheme = localStorage.getItem('color-scheme');

if (savedColorScheme === 'dark') {
  document.documentElement.style.colorScheme = 'dark';
  document.body.classList.remove('light');
  toggleBtnImage.src = 'images/icon-sun.svg';
} else {
  document.documentElement.style.colorScheme = 'light';
  document.body.classList.add('light');
  toggleBtnImage.src = 'images/icon-moon.svg';
}

toggleBtn.addEventListener('click', function () {
  document.body.classList.toggle('light');
  if (document.body.classList.contains('light')) {
    toggleBtnImage.src = 'images/icon-moon.svg';
    document.documentElement.style.colorScheme = 'light';
    localStorage.setItem('color-scheme', 'light');
  } else {
    toggleBtnImage.src = 'images/icon-sun.svg';
    document.documentElement.style.colorScheme = 'dark';
    localStorage.setItem('color-scheme', 'dark');
  }
});
