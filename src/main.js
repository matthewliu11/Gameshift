import { Game } from './game.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

if (ctx) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const game = new Game();

    // Set up button event listeners
    document.getElementById('exercise-btn')?.addEventListener('click', () => game.addHabit('exercise', 1));
    document.getElementById('productivity-btn')?.addEventListener('click', () => game.addHabit('productivity', 1));
    document.getElementById('sleep-btn')?.addEventListener('click', () => game.addHabit('sleep', 1));

    function gameLoop() {
        game.update();
        game.render(ctx);
        requestAnimationFrame(gameLoop);
    }

    // Start the game loop
    gameLoop();
} else {
    console.error("Could not get 2D context from canvas.");
}
