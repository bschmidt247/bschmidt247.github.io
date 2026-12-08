// Get the canvas 
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = canvas.parentElement.clientWidth);
let height = (canvas.height = canvas.parentElement.clientHeight);
window.addEventListener("resize", () => {
    width = (canvas.width = canvas.parentElement.clientWidth);
    height = (canvas.height = canvas.parentElement.clientHeight);
});

// phone display 
const display = document.getElementById('phoneDisplay');
const dialButton = document.getElementById('dialButton');


let phoneNumber = '';
// Ball powerup variable 
let frozen = false;
// Dial button

dialButton.addEventListener('click', () => {

    phoneNumber = '';
    display.textContent = 'Enter Number...';
    alert("Phone number dialed");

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
        this.hitCooldown = 0;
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
        if (frozen) {return;}
        if (this.x + this.size >= width) {
            this.x = width - this.size;
            this.velX = -this.velX;
        }
        if (this.x - this.size <= 0) {
            this.x = this.size;
            this.velX = -this.velX;
        }
        if (this.y + this.size >= height) {
            this.y = height - this.size;
            this.velY = -this.velY;
        }
        if (this.y - this.size <= 0) {
            this.y = this.size;
            this.velY = -this.velY;
        }
        if (this.hitCooldown > 0) {
        this.hitCooldown--;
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

                if (distance < this.size + ball.size && this.hitCooldown === 0 && ball.hitCooldown === 0) {
                    const tempX = this.velX;
                    const tempY = this.velY;
                    this.velX = ball.velX;
                    this.velY = ball.velY;
                    ball.velX = tempX;
                    ball.velY = tempY;
                    this.hitCooldown = 10;
                    ball.hitCooldown = 10;
                    // Fix overlapping issue 
                    const overlap = (this.size + ball.size) - distance;

                    const nx = dx / distance;
                    const ny = dy / distance;
                    
                    this.x += (nx * overlap) / 2;
                    this.y += (ny * overlap) / 2;

                    ball.x -= (nx * overlap) / 2;
                    ball.y -= (ny * overlap) / 2;

                    this.size = random(25, 55);
                    ball.size = random(25, 55);
                }
            }
        }
    }
}
 // Powerball class
    class PowerBall extends Ball {
    constructor(x, y, velX, velY, color, size) {
        super(x, y, velX, velY, color, size, "★");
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
    // Add a powerball to the balls
    const powerBall = new PowerBall(
        random(60, width - 60),
        random(60, height - 60),
        random(-4, 4) || 2,
        random(-4, 4) || -2,
        "gold",
        45
    );
balls.push(powerBall);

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
                if (ball instanceof PowerBall) {
                if (Math.random() < 0.5) {
                frozen = true;
                setTimeout(() => {
                frozen = false;
                }, 5000);
                alert("Lucky! Balls frozen for 5 seconds.");
            } 
            else {
            phoneNumber = '';
            display.textContent = "Enter Number...";
            alert("Oops! Number deleted.");
        }
        return;
        }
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

