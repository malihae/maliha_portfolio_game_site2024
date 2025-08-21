function startGame() {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContent = document.getElementById('mainContent');

    // Fade out the start screen and show the main site
    loadingScreen.style.display = 'none';
    mainContent.style.display = 'block';

    // Optional: Add sound effect (if you want later)
    // const audio = new Audio('assets/sfx/start.mp3');
    // audio.play();
}
