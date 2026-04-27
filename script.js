// Lógica del Carrusel (Cambio automático cada 3 segundos)
let slideIndex = 0;
const slides = document.querySelectorAll(".carousel-slide");

function showSlides() {
    // Ocultar todas las imágenes
    slides.forEach(slide => {
        slide.classList.remove("active");
    });
    
    // Avanzar al siguiente índice
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    
    // Mostrar la imagen actual
    slides[slideIndex - 1].classList.add("active");
    
    // Cambiar cada 3 segundos
    setTimeout(showSlides, 3000); 
}

// Iniciar carrusel cuando cargue la página
document.addEventListener("DOMContentLoaded", () => {
    if(slides.length > 0) {
        showSlides();
    }
});

// Lógica del Lightbox (Agrandar imágenes y poner título)
function openLightbox(imageSrc, imageTitle) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightbox.style.display = "block";
    lightboxImg.src = imageSrc;
    lightboxCaption.innerHTML = imageTitle;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// Cerrar lightbox si se hace clic fuera de la imagen
document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target !== document.getElementById('lightbox-img')) {
        closeLightbox();
    }
});

/* Avisis de privacidad */
// Seleccionamos todos los elementos 'details' dentro del acordeón de privacidad
const accordions = document.querySelectorAll('.privacy-accordion details');

accordions.forEach((targetDetail) => {
    targetDetail.addEventListener('click', () => {
        // Al hacer clic, cerramos todos los que NO sean el que acabamos de abrir
        accordions.forEach((detail) => {
            if (detail !== targetDetail) {
                detail.removeAttribute('open');
            }
        });
    });
});