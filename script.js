const magnato = document.querySelector('.magnato');
const magnatoText = document.querySelector('.text');
const debug = document.querySelector('.debugger');

const magnatoStrength = 40;       // for movement
const magnatoRotateStrength = 15; // for 3D tilt
const magnatoTextStrength = 60;   // for text float




const activeMagnato = (event) => {
    let boxBounds = magnato.getBoundingClientRect();

    // Normalize -0.5 → 0.5
    const relX = ((event.clientX - boxBounds.left) / magnato.offsetWidth) - 0.5;
    const relY = ((event.clientY - boxBounds.top) / magnato.offsetHeight) - 0.5;

    // Debug info
    debug.innerHTML =
        'relX: ' + relX.toFixed(2) +
        '<br>relY: ' + relY.toFixed(2);

    // Animate button (translation + rotation)
    gsap.to(magnato, {
        x: relX * magnatoStrength,
        y: relY * magnatoStrength,
        rotationY: relX * magnatoRotateStrength,
        rotationX: -relY * magnatoRotateStrength,
        transformPerspective: 500,
        ease: "power3.out",
        duration: 0.4
    });

    // Animate text (floats more loosely)
    gsap.to(magnatoText, {
        x: relX * magnatoTextStrength,
        y: relY * magnatoTextStrength,
        ease: "power3.out",
        duration: 0.6
    });
};

const resetMagnato = () => {
    gsap.to(magnato, {
        x: 0,
        y: 0,
        rotationX: 0,
        rotationY: 0,
        ease: "elastic.out(1, 0.4)", // bounce back like sphere
        duration: 1.2
    });

    gsap.to(magnatoText, {
        x: 0,
        y: 0,
        ease: "elastic.out(1, 0.4)",
        duration: 1.5
    });
};


magnato.addEventListener("mousemove", activeMagnato);
magnato.addEventListener("mouseleave", resetMagnato);
