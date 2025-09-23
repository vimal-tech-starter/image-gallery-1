// App.Lightbox - handles image lightbox, navigation, zoom, pan
window.App = window.App || {};
App.Lightbox = (() => {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const btnClose = document.querySelector(".close-btn");
    const btnPrev = document.querySelector(".prev-btn");
    const btnNext = document.querySelector(".next-btn");
    const controls = [btnClose, btnPrev, btnNext];

    let currentIndex = 0;
    let allImages = [];
    let hideControlsTimer;
    let isZoomed = false, isDragging = false;
    let startX, startY, offsetX = 0, offsetY = 0, currentScale = 1;
    let initialDistance = 0, initialScale = 1;

    function open(index, images) {
        allImages = images;
        currentIndex = index;
        lightboxImg.src = allImages[currentIndex];
        lightbox.style.display = "flex";
        requestAnimationFrame(() => lightbox.classList.add("show"));
        resetHideControlsTimer();
    }

    function close() {
        lightbox.classList.remove("show");
        setTimeout(() => lightbox.style.display = "none", 300);
        resetZoom();
    }

    function changeImage(direction) {
        resetZoom();
        lightboxImg.classList.remove("slide-left", "slide-right");
        if (direction === "next") lightboxImg.classList.add("slide-left");
        else lightboxImg.classList.add("slide-right");

        setTimeout(() => {
            if (direction === "next") currentIndex = (currentIndex + 1) % allImages.length;
            else currentIndex = (currentIndex - 1 + allImages.length) % allImages.length;
            lightboxImg.src = allImages[currentIndex];
            lightboxImg.classList.remove("slide-left", "slide-right");
        }, 300);

        resetHideControlsTimer();
    }

    function hideControls() { controls.forEach(b => b.classList.add("hidden")); }
    function showControls() { controls.forEach(b => b.classList.remove("hidden")); }
    function resetHideControlsTimer() {
        showControls();
        clearTimeout(hideControlsTimer);
        hideControlsTimer = setTimeout(hideControls, 3000);
    }

    // Event listeners
    btnClose.addEventListener("click", close);
    btnNext.addEventListener("click", () => changeImage("next"));
    btnPrev.addEventListener("click", () => changeImage("prev"));

    lightbox.addEventListener("mousemove", resetHideControlsTimer);
    lightbox.addEventListener("click", resetHideControlsTimer);
    lightbox.addEventListener("touchstart", resetHideControlsTimer);

    lightbox.addEventListener("click", e => { if (e.target === lightbox) close(); });

    // TODO: zoom, pan, swipe logic (same as before, can also be refactored here)

    return { open, close };
})();
