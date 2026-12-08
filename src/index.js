const game = document.getElementById('game');
const bucket = document.getElementById('bucket');
const overlay = document.getElementById('overlay');
const message = document.getElementById('message');
const startBtn = document.getElementById('startBtn');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');

let score, lives, bobas, bucketX, spawnTimer, lastTime;
let running = false;
const keys = {};

function startGame() {
    document.querySelectorAll('.boba').forEach(b => b.remove());
    score = 0;
    lives = 3;
    bobas = [];
    spawnTimer = 0;
    scoreEl.textContent = score;
    livesEl.textContent = lives;
    moveBucket((game.clientWidth - bucket.offsetWidth) / 2);
    overlay.classList.add('hidden');
    running = true;
    lastTime = performance.now();
    requestAnimationFrame(loop);
}

function moveBucket(x) {
    const max = game.clientWidth - bucket.offsetWidth;
    bucketX = Math.max(0, Math.min(x, max));
    bucket.style.transform = `translateX(${bucketX}px)`;
}

function spawnBoba() {
    const el = document.createElement('div');
    el.className = 'boba absolute top-0 left-0 w-7 h-7 rounded-full bg-stone-800 shadow-inner';
    game.insertBefore(el, overlay);
    const x = Math.random() * (game.clientWidth - 28);
    bobas.push({ el, x, y: -28 });
}

function loop(now) {
    if (!running) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05); // seconds
        lastTime = now;

    if (keys.ArrowLeft) moveBucket(bucketX - 350 * dt);
    if (keys.ArrowRight) moveBucket(bucketX + 350 * dt);

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
        spawnBoba();
        spawnTimer = Math.max(0.4, 1.1 - score * 0.02);
    }

    const speed = 150 + score * 6;       // gets faster
    const bucketTop = bucket.offsetTop;

    for (let i = bobas.length - 1; i >= 0; i--) {
        const b = bobas[i];
        const oldBottom = b.y + 28;
        b.y += speed * dt;
        b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;

        const crossedRim = oldBottom <= bucketTop && b.y + 28 >= bucketTop;
        const center = b.x + 14;
        const overBucket = center >= bucketX && center <= bucketX + bucket.offsetWidth;

            if (crossedRim && overBucket) {
                score++;
                scoreEl.textContent = score;
                b.el.remove();
                bobas.splice(i, 1);
            } else if (b.y > game.clientHeight) {
                lives--;
                livesEl.textContent = lives;
                b.el.remove();
                bobas.splice(i, 1);
            if (lives === 0) {
                endGame();
                return;
            }
            }
        }

    requestAnimationFrame(loop);
}

function endGame() {
    running = false;
    message.textContent = `Game over! You caught ${score} boba.`;
    startBtn.textContent = 'Play again';
    overlay.classList.remove('hidden');
}

startBtn.addEventListener('click', startGame);

document.addEventListener('keydown', e => {
    if (e.key.startsWith('Arrow')) e.preventDefault();
        keys[e.key] = true;
    });
    document.addEventListener('keyup', e => keys[e.key] = false);

    game.addEventListener('pointermove', e => {
        if (!running) return;
        const left = game.getBoundingClientRect().left + game.clientLeft;
        moveBucket(e.clientX - left - bucket.offsetWidth / 2);
})