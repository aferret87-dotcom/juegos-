// user.js

// Muestra el menú principal y oculta la pantalla de bienvenida
function showMainMenu() {
  document.getElementById('welcome-screen')?.classList.add('d-none');
  document.getElementById('game-menu')?.classList.remove('d-none');
  document.querySelector('header')?.classList.remove('d-none');
  document.querySelector('footer')?.classList.remove('d-none');
}

// Muestra la pantalla de bienvenida y oculta el menú
function showWelcomeScreen() {
  document.getElementById('welcome-screen')?.classList.remove('d-none');
  document.getElementById('game-menu')?.classList.add('d-none');
  document.querySelector('header')?.classList.remove('d-none');
  document.querySelector('footer')?.classList.remove('d-none');
}

// Muestra el nombre del jugador en pantalla
function displayPlayerName(name) {
  const playerNameDisplay = document.getElementById('player-name');
  if (playerNameDisplay) {
    playerNameDisplay.textContent = name ? `👤 ${name}` : '';
  }
}

// Guarda el nombre del jugador en localStorage
function savePlayerName(name) {
  localStorage.setItem('playerName', name);
}

// Borra el nombre del jugador
export function clearPlayerName() {
  localStorage.removeItem('playerName');
  displayPlayerName('');
  showWelcomeScreen();
}

// Inicialización del usuario
export function initUser() {
  const welcomeScreen = document.getElementById('welcome-screen');
  const nameForm = document.getElementById('name-form');
  const playerNameDisplay = document.getElementById('player-name');
  const gameMenu = document.getElementById('game-menu');

  if (!welcomeScreen || !nameForm || !playerNameDisplay || !gameMenu) {
    console.error('Uno o más elementos no se encontraron en el DOM');
    return;
  }

  // Si ya hay nombre guardado, saltar directo al menú
  const savedName = localStorage.getItem('playerName');
  if (savedName) {
    displayPlayerName(savedName);
    showMainMenu();
  } else {
    showWelcomeScreen();
  }

  // Manejo del formulario de bienvenida
  nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('username');
    const name = input.value.trim();
    if (name !== '') {
      savePlayerName(name);
      displayPlayerName(name);
      showMainMenu();
    }
  });
}
