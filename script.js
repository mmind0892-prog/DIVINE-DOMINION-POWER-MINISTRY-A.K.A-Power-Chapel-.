const logoContainer = document.querySelector('.logo-container');

let posX = 0;
let posY = 0;
let velocityX = 2; // horizontal speed
let velocityY = 3; // vertical speed
let angleX = 0; // rotation X
let angleY = 0; // rotation Y

function animate() {
    const containerWidth = 200;
    const containerHeight = 200;
    const logoSize = 100;

    // Update position
    posX += velocityX;
    posY += velocityY;

    // Bounce off walls
    if(posX + logoSize >= containerWidth || posX <= 0) velocityX *= -1;
    if(posY + logoSize >= containerHeight || posY <= 0) velocityY *= -1;

    // Rotate logo
    angleX += 2;
    angleY += 3;

    logoContainer.style.transform = `translate3d(${posX}px, ${posY}px, 0px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;

    requestAnimationFrame(animate);
}

animate();
