function animate() {
    // Pozitsiyani o'zgartirish
    element.style.transform = `translateX(${pos}px)`;
    pos += 5;

    // Keyingi frame uchun chaqirish
    requestAnimationFrame(animate);
}

// Boshlash
requestAnimationFrame(animate);
