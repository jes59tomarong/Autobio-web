 const likeButton = document.getElementById('likeButton');
  const body = document.body;

  // On page load — check for saved mode
  const savedMode = localStorage.getItem('mode');
  if (savedMode === 'dark') {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    likeButton.textContent = 'Light me';
  } else {
    body.classList.add('light-mode');
    likeButton.textContent = 'Press me';
  }

  // When button is clicked — toggle mode and save preference
  likeButton.addEventListener('click', () => {
    if (body.classList.contains('light-mode')) {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
      likeButton.textContent = 'Light me';
      localStorage.setItem('mode', 'dark'); // Save
    } else {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
      likeButton.textContent = 'Press me';
      localStorage.setItem('mode', 'light'); // Save
    }
  });

const menuButton = document.getElementById('menu-button');
const sidebar = document.getElementById('sidebar');

let sidebarOpen = false;


menuButton.addEventListener('click', (event) => {
  event.stopPropagation(); 
  if (!sidebarOpen) {
    sidebar.style.width = '300px';
    sidebarOpen = true;
  } else {
    sidebar.style.width = '0';
    sidebarOpen = false;
  }
});

sidebar.addEventListener('click', (event) => {
  event.stopPropagation();
});

document.addEventListener('click', () => {
  if (sidebarOpen) {
    sidebar.style.width = '0';
    sidebarOpen = false;
  }
});

