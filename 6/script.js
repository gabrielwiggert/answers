// script.js
const achilles = document.getElementById('achilles');
const tortoise = document.getElementById('tortoise');
const track = document.getElementById('track');

let achillesPos = 0;
// Tortoise starts with a head start (in pixels)
let tortoisePos = 200;

// Achilles moves 10% of the remaining distance each frame
const achillesSpeedFactor = 0.1;
// Tortoise also moves, but much slower
const tortoiseSpeed = 0.5;

function animate() {
    // Calculate the distance between them
    const distance = tortoisePos - achillesPos;

    // If the distance is negligible, stop the animation
    if (distance < 0.1) {
        console.log("Achilles has virtually caught the Tortoise.");
        return;
    }

    // Achilles moves a fraction of the remaining distance
    achillesPos += distance * achillesSpeedFactor;

    // The tortoise moves forward at a constant, slower speed
    tortoisePos += tortoiseSpeed;

    // Ensure they don't go past the track
    const trackWidth = track.clientWidth - tortoise.clientWidth;
    if (tortoisePos > trackWidth) {
        tortoisePos = trackWidth;
        achillesPos = trackWidth - 0.01; // Place Achilles just behind
    }


    // Update the visual positions
    achilles.style.left = achillesPos + 'px';
    tortoise.style.left = tortoisePos + 'px';

    // Request the next animation frame
    requestAnimationFrame(animate);
}

// Start the animation
animate();
