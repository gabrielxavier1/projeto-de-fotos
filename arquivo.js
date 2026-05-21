const slides = document.querySelectorAll(".hero-slide")
const previousSlideButton = document.querySelector("#prev-slide")
const nextSlideButton = document.querySelector("#next-slide")
const filterButtons = document.querySelectorAll(".filter-button")
const photoCards = document.querySelectorAll(".photo-card")
const lightbox = document.querySelector("#lightbox")
const lightboxImage = document.querySelector("#lightbox-image")
const lightboxTitle = document.querySelector("#lightbox-title")
const closeLightboxButton = document.querySelector(".close-lightbox")
const contactForm = document.querySelector(".contact-form")
const formFeedback = document.querySelector(".form-feedback")

let currentSlide = 0

function showSlide(index) {
    slides[currentSlide].classList.remove("active")
    currentSlide = (index + slides.length) % slides.length
    slides[currentSlide].classList.add("active")
}

function showNextSlide() {
    showSlide(currentSlide + 1)
}

function showPreviousSlide() {
    showSlide(currentSlide - 1)
}

function filterGallery(selectedCategory) {
    photoCards.forEach((card) => {
        const shouldShow = selectedCategory === "todas" || card.dataset.category === selectedCategory
        card.classList.toggle("hidden", !shouldShow)
    })
}

function openLightbox(card) {
    const image = card.querySelector("img")

    lightboxImage.src = card.dataset.full
    lightboxImage.alt = image.alt
    lightboxTitle.textContent = card.dataset.title
    lightbox.classList.add("open")
    lightbox.setAttribute("aria-hidden", "false")
    document.body.style.overflow = "hidden"
}

function closeLightbox() {
    lightbox.classList.remove("open")
    lightbox.setAttribute("aria-hidden", "true")
    lightboxImage.src = ""
    document.body.style.overflow = ""
}

nextSlideButton.addEventListener("click", showNextSlide)
previousSlideButton.addEventListener("click", showPreviousSlide)

setInterval(showNextSlide, 5500)

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-button.active").classList.remove("active")
        button.classList.add("active")
        filterGallery(button.dataset.filter)
    })
})

photoCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card))
})

closeLightboxButton.addEventListener("click", closeLightbox)

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox()
    }
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox()
    }
})

contactForm.addEventListener("submit", (event) => {
    event.preventDefault()
    contactForm.reset()
    formFeedback.textContent = "Mensagem preparada com sucesso. Obrigado pelo contato!"
})
