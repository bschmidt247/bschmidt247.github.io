// Get the canvas 
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let width =
    (canvas.width =
        canvas.parentElement.clientWidth);

let height =
    (canvas.height =
        canvas.parentElement.clientHeight);
window.addEventListener("resize", () => {

    width =
        (canvas.width =
            canvas.parentElement.clientWidth);

    height =
        (canvas.height =
            canvas.parentElement.clientHeight);

});

// phone display 
const display = document.getElementById('phoneDisplay');
const dialButton = document.getElementById('dialButton');


let phoneNumber = '';

// Dial button

dialButton.addEventListener('click', () => {

    phoneNumber = '';
    display.textContent = 'Enter Number...';

});
 // Function to generate random number
function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Ball class
class Ball {
    

    constructor(x, y, velX, velY, color, size, number) {

        this.x = x;
        this.y = y;

        this.velX = velX;
        this.velY = velY;

        this.color = color;

        this.size = size;

        this.number = number;
    }

    draw() {

        ctx.beginPath();

        ctx.fillStyle = this.color;

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            2 * Math.PI
        );

        ctx.fill();

        ctx.fillStyle = "white";

        ctx.font =
            `${this.size}px Science Gothic`;

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(this.number, this.x, this.y);
    }
    update() {
        if (this.x + this.size >= width) {
            this.velX = -this.velX;
        }
        if (this.x - this.size <= 0) {
            this.velX = -this.velX;
        }
        if (this.y + this.size >= height) {
            this.velY = -this.velY;
        }
        if (this.y - this.size <= 0) {
            this.velY = -this.velY;
        }
        this.x += this.velX;
        this.y += this.velY;
    }
    collisionDetect() {

        for (const ball of balls) {
            if (this !== ball) {
                const dx = this.x - ball.x;
                const dy = this.y - ball.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.size + ball.size) {
                    const tempX = this.velX;
                    const tempY = this.velY;
                    this.velX = ball.velX;
                    this.velY = ball.velY;
                    ball.velX = tempX;
                    ball.velY = tempY;
                    this.size = random(25, 55);

                    ball.size = random(25, 55);
                }
            }
        }
    }
}
// create balls
const balls = [];
const colors = [
    "#941b05",
    "#1b6504",
    "#47682C",
    "#b2f55b",
    "#1B2F33"
];
for (
    let i = 0;
    i <= 9;
    i++
) {
let size = random(30, 50);
let x;
let y;
let validPosition = false;
    while (!validPosition) {
        x = random(size, width - size);
        y = random(size, height - size);
        validPosition =true;
        for (const ball of balls) {
            const dx = x - ball.x;
            const dy = y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < size + ball.size + 30) {
                validPosition = false;
                break;
            }
        }
    }
    const ball =
        new Ball(x, y, random(-4, 4) || 2, random(-4, 4) || -2,
            colors[
                i %
                colors.length
            ],
            size,
            i
        );
    balls.push(ball);
}
// Ball canvas click detection 
canvas.addEventListener("click",event => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        for (const ball of balls) {
            const dx = mouseX - ball.x;
            const dy = mouseY - ball.y;
            const distance = Math.sqrt( dx * dx + dy * dy);
            if (distance <= ball.size) {
                if (display.textContent === "Enter Number...") {
                    phoneNumber = '';
                }
                phoneNumber += ball.number;
                display.textContent = phoneNumber;
            }
        }
    }
);
// Loop for animation
function loop() {
    ctx.clearRect(0, 0, width, height);
    for (const ball of balls) {
        ball.draw();
        ball.update();
        ball.collisionDetect();
    }
    requestAnimationFrame(loop);
}
loop();

