const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
console.log(context);

canvas.width = innerHeight * 0.9;
canvas.height = innerHeight * 0.9;

class Circle {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
    }

    draw() {
        context.fillStyle = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
    }
}
let circles = [];

const mouse = {
    x: undefined,
    y: undefined
};

let mouseDown = false;
let color = 'red';
let brushSize = 30;

addEventListener('mousedown', function(event) {
    mouseDown = true;
})

addEventListener('mouseup', function(event) {
    mouseDown = false;
})

//These event only fires on the canvas

//To draw the initial circle
canvas.addEventListener('mousedown', function(event) {
    drawCircle();
})

//Draw circles when moving mouse
canvas.addEventListener('mousemove', function (event) {
    //Use offsetX and Y when you move the canvas on the webpage. Webpage x and y coordinates are different from canvas x and y coordinates (different starting points)
    mouse.x = event.offsetX;
    mouse.y = event.offsetY;

    if(mouseDown) {
        drawCircle();
    }
})

function animate() {
    requestAnimationFrame(animate);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.height, canvas.width)

    circles.forEach((circle, circleIndex) => {
        circle.draw();
    });
}
animate();

function drawCircle() {
    circles.push(
        new Circle(mouse.x, mouse.y, brushSize, color)
    );
}

function changeColor(_color) {
    color = _color;
}

function clearCircles() {
    circles = [];
}

function setBrushSize() {
    let elem = document.getElementById("brushSize");
    let value = parseInt(elem.value);

    if (Number.isInteger(value)) {
        brushSize = value;
    }
    else {
        alert(elem.value + " is not a number!");
    }
}