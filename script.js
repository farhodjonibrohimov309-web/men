
/* ==========================================
   VELOCITY MOTORS — VANILLA JAVASCRIPT
========================================== */

"use strict";

/* ------------------------------------------
   1. VEHICLE DATABASE
------------------------------------------ */

const cars = [
    {
        id: 1,
        brand: "BMW",
        name: "BMW M5 Competition",
        year: 2024,
        price: 115000,
        speed: 305,
        acceleration: 3.3,
        engine: "4.4L Twin-Turbo V8",
        power: "625 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",
        description: "The BMW M5 Competition combines executive luxury with extraordinary performance. Its twin-turbocharged V8 and advanced M engineering deliver an exhilarating driving experience."
    },
    {
        id: 2,
        brand: "BMW",
        name: "BMW M4 Competition",
        year: 2024,
        price: 85000,
        speed: 290,
        acceleration: 3.5,
        engine: "3.0L Twin-Turbo Inline-6",
        power: "510 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=85",
        description: "An iconic performance coupe featuring precision engineering, aggressive styling and a high-performance inline-six engine."
    },
    {
        id: 3,
        brand: "BMW",
        name: "BMW M3 Competition",
        year: 2023,
        price: 78000,
        speed: 290,
        acceleration: 3.5,
        engine: "3.0L Twin-Turbo Inline-6",
        power: "510 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1523983388277-94jada49f7a5?auto=format&fit=crop&w=1000&q=85",
        description: "The M3 Competition is a versatile sports sedan that blends everyday practicality with track-inspired performance."
    },
    {
        id: 4,
        brand: "Mercedes-Benz",
        name: "Mercedes-AMG GT",
        year: 2024,
        price: 145000,
        speed: 315,
        acceleration: 3.2,
        engine: "4.0L Twin-Turbo V8",
        power: "585 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1618843479313-40f8ccb4b4d8?auto=format&fit=crop&w=1000&q=85",
        description: "A grand touring machine combining striking design, handcrafted AMG performance and a refined luxury interior."
    },
    {
        id: 5,
        brand: "Mercedes-Benz",
        name: "Mercedes-Benz S-Class",
        year: 2024,
        price: 125000,
        speed: 250,
        acceleration: 4.9,
        engine: "3.0L Turbo Inline-6",
        power: "429 HP",
        fuel: "Petrol / Hybrid",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=85",
        description: "The S-Class represents modern luxury with advanced comfort technology, sophisticated design and refined driving dynamics."
    },
    {
        id: 6,
        brand: "Mercedes-Benz",
        name: "Mercedes-AMG C63",
        year: 2023,
        price: 95000,
        speed: 280,
        acceleration: 3.4,
        engine: "2.0L Turbo Hybrid",
        power: "680 HP",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=1000&q=85",
        description: "A new era of AMG performance with electrified power, aggressive styling and advanced driving technology."
    },
    {
        id: 7,
        brand: "Lamborghini",
        name: "Lamborghini Huracán EVO",
        year: 2022,
        price: 265000,
        speed: 325,
        acceleration: 2.9,
        engine: "5.2L Naturally Aspirated V10",
        power: "640 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1511919884226-fd3CAD34687c?auto=format&fit=crop&w=1000&q=85",
        description: "The Huracán EVO is a pure expression of Lamborghini's V10 heritage, featuring sharp design, exceptional handling and an unforgettable sound."
    },
    {
        id: 8,
        brand: "Lamborghini",
        name: "Lamborghini Aventador SVJ",
        year: 2021,
        price: 600000,
        speed: 350,
        acceleration: 2.8,
        engine: "6.5L Naturally Aspirated V12",
        power: "770 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=85",
        description: "A limited-production supercar focused on aerodynamic efficiency, V12 power and uncompromising track performance."
    },
    {
        id: 9,
        brand: "Lamborghini",
        name: "Lamborghini Urus",
        year: 2024,
        price: 240000,
        speed: 305,
        acceleration: 3.3,
        engine: "4.0L Twin-Turbo V8",
        power: "650 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
        description: "A super SUV delivering Lamborghini performance with everyday versatility, space and luxury."
    },
    {
        id: 10,
        brand: "Ferrari",
        name: "Ferrari 296 GTB",
        year: 2024,
        price: 330000,
        speed: 330,
        acceleration: 2.9,
        engine: "3.0L Twin-Turbo V6 Hybrid",
        power: "830 HP",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=85",
        description: "A revolutionary Ferrari sports car combining a turbocharged V6 with hybrid technology for exceptional performance."
    },
    {
        id: 11,
        brand: "Ferrari",
        name: "Ferrari SF90 Stradale",
        year: 2023,
        price: 525000,
        speed: 340,
        acceleration: 2.5,
        engine: "4.0L Twin-Turbo V8 Hybrid",
        power: "1000 HP",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1592840496694-26d035b9f70?auto=format&fit=crop&w=1000&q=85",
        description: "Ferrari's advanced hybrid supercar, featuring extraordinary power, four-wheel drive and cutting-edge technology."
    },
    {
        id: 12,
        brand: "Ferrari",
        name: "Ferrari F8 Tributo",
        year: 2022,
        price: 280000,
        speed: 340,
        acceleration: 2.9,
        engine: "3.9L Twin-Turbo V8",
        power: "710 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=85",
        description: "A tribute to Ferrari's legendary V8 architecture, featuring beautiful Italian design and outstanding performance."
    },
    {
        id: 13,
        brand: "Tesla",
        name: "Tesla Model S Plaid",
        year: 2024,
        price: 90000,
        speed: 322,
        acceleration: 2.1,
        engine: "Tri-Motor Electric",
        power: "1020 HP",
        fuel: "Electric",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=85",
        description: "An all-electric performance sedan with instant acceleration, advanced technology and impressive long-distance capability."
    },
    {
        id: 14,
        brand: "Tesla",
        name: "Tesla Model 3 Performance",
        year: 2024,
        price: 55000,
        speed: 262,
        acceleration: 3.1,
        engine: "Dual-Motor Electric",
        power: "510 HP",
        fuel: "Electric",
        image: "https://images.unsplash.com/photo-1566055909643-a51b427d082e?auto=format&fit=crop&w=1000&q=85",
        description: "A responsive electric sedan combining performance, minimalist design, modern technology and everyday usability."
    },
    {
        id: 15,
        brand: "Tesla",
        name: "Tesla Model X",
        year: 2024,
        price: 85000,
        speed: 250,
        acceleration: 3.9,
        engine: "Dual-Motor Electric",
        power: "670 HP",
        fuel: "Electric",
        image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1000&q=85",
        description: "A spacious electric SUV with distinctive design, advanced safety systems and exceptional electric performance."
    },
    {
        id: 16,
        brand: "Nissan",
        name: "Nissan GT-R R35",
        year: 2023,
        price: 120000,
        speed: 315,
        acceleration: 2.9,
        engine: "3.8L Twin-Turbo V6",
        power: "565 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1000&q=85",
        description: "The legendary GT-R combines advanced all-wheel-drive technology, twin-turbo power and precision engineering."
    },
    {
        id: 17,
        brand: "Nissan",
        name: "Nissan Z",
        year: 2024,
        price: 45000,
        speed: 250,
        acceleration: 4.5,
        engine: "3.0L Twin-Turbo V6",
        power: "400 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=85",
        description: "A modern sports coupe that honors Nissan's heritage with a powerful twin-turbo engine and driver-focused design."
    },
    {
        id: 18,
        brand: "Nissan",
        name: "Nissan Skyline GT-R R34",
        year: 2002,
        price: 150000,
        speed: 250,
        acceleration: 4.9,
        engine: "2.6L Twin-Turbo Inline-6",
        power: "280 HP",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85",
        description: "A celebrated Japanese performance icon known for its RB26 engine, racing heritage and legendary tuning potential."
    }
];

/* ------------------------------------------
   2. FEATURED VEHICLES
------------------------------------------ */

const featuredIds = [1, 4, 7, 10, 13, 16];

const featuredCars = featuredIds
    .map(id => cars.find(car => car.id === id))
    .filter(Boolean);

/* ------------------------------------------
   3. APP STATE
------------------------------------------ */

let selectedBrand = "all";
let favoritesOnly = false;
let currentSlide = 0;
let carouselTimer = null;
let searchTerm = "";

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("velocityFavorites")) || [];
} catch {
    favorites = [];
}

const carGrid = document.getElementById("carGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const favoriteCount = document.getElementById("favoriteCount");
const carouselTrack = document.getElementById("carouselTrack");
const carouselDots = document.getElementById("carouselDots");
const carouselCounter = document.getElementById("carouselCounter");
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const toastElement = document.getElementById("toast");

/* ------------------------------------------
   4. HELPERS
------------------------------------------ */

function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    }).format(price);
}

function fallbackImage(image) {
    image.onerror = function () {
        this.onerror = null;
        this.src = "https://placehold.co/1000x600/151515/c8a96b?text=VELOCITY+MOTORS";
    };
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function showToast(message) {
    toastElement.textContent = message;
    toastElement.classList.add("show");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
        toastElement.classList.remove("show");
    }, 2500);
}

/* ------------------------------------------
   5. FAVORITES
------------------------------------------ */

function saveFavorites() {
    localStorage.setItem("velocityFavorites", JSON.stringify(favorites));
    updateFavoriteCount();
}

function updateFavoriteCount() {
    favoriteCount.textContent = favorites.length;
}

function isFavorite(carId) {
    return favorites.includes(carId);
}

function toggleFavorite(carId) {
    if (isFavorite(carId)) {
        favorites = favorites.filter(id => id !== carId);
        showToast("Removed from favorites");
    } else {
        favorites.push(carId);
        showToast("Added to favorites");
    }

    saveFavorites();
    renderCars();
    renderCarousel();
}

function bindFavoriteButtons(container = document) {
    container.querySelectorAll(".favorite-btn").forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();

            const id = Number(button.dataset.id);
            toggleFavorite(id);
        });
    });
}

/* ------------------------------------------
   6. CAR CARD RENDERING
------------------------------------------ */

function createCarCard(car) {
    const favoriteClass = isFavorite(car.id) ? "active" : "";
    const favoriteIcon = isFavorite(car.id) ? "♥" : "♡";

    return `
        <article class="car-card">
            <div class="car-image">
                <img
                    src="${escapeHTML(car.image)}"
                    alt="${escapeHTML(car.name)}"
                    loading="lazy"
                    onerror="fallbackImage(this)"
                >

                <span class="car-brand-label">${escapeHTML(car.brand)}</span>

                <button
                    class="favorite-btn ${favoriteClass}"
                    data-id="${car.id}"
                    aria-label="Toggle favorite"
                >${favoriteIcon}</button>
            </div>

            <div class="car-details">
                <h3 class="car-title">${escapeHTML(car.name)}</h3>
                <p class="car-year">${car.year} MODEL</p>

                <div class="car-price">${formatPrice(car.price)}</div>

                <div class="car-specs">
                    <div class="spec">
                        <span>TOP SPEED</span>
                        <span>${car.speed} km/h</span>
                    </div>

                    <div class="spec">
                        <span>0–100 KM/H</span>
                        <span>${car.acceleration}s</span>
                    </div>

                    <div class="spec">
                        <span>ENGINE</span>
                        <span>${escapeHTML(car.power)}</span>
                    </div>
                </div>

                <div class="car-actions">
                    <button class="view-details" data-id="${car.id}">
                        VIEW DETAILS ↗
                    </button>
                    <span class="car-arrow">→</span>
                </div>
            </div>
        </article>
    `;
}

function renderCars() {
    let filteredCars = [...cars];

    // Brand filter
    if (selectedBrand !== "all") {
        filteredCars = filteredCars.filter(
            car => car.brand === selectedBrand
        );
    }

    // Search filter
    if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();

        filteredCars = filteredCars.filter(car => {
            return (
                car.name.toLowerCase().includes(term) ||
                car.brand.toLowerCase().includes(term) ||
                String(car.year).includes(term) ||
                car.engine.toLowerCase().includes(term)
            );
        });
    }

    // Favorites filter
    if (favoritesOnly) {
        filteredCars = filteredCars.filter(car =>
            favorites.includes(car.id)
        );
    }

    // Sorting
    const sortValue = document.getElementById("sortSelect").value;

    switch (sortValue) {
        case "price-asc":
            filteredCars.sort((a, b) => a.price - b.price);
            break;

        case "price-desc":
            filteredCars.sort((a, b) => b.price - a.price);
            break;

        case "year-desc":
            filteredCars.sort((a, b) => b.year - a.year);
            break;

        case "year-asc":
            filteredCars.sort((a, b) => a.year - b.year);
            break;

        case "speed-desc":
            filteredCars.sort((a, b) => b.speed - a.speed);
            break;
    }

    carGrid.innerHTML = filteredCars.map(createCarCard).join("");

    resultsCount.textContent = `${filteredCars.length} vehicles`;

    emptyState.classList.toggle("show", filteredCars.length === 0);
    carGrid.style.display = filteredCars.length === 0 ? "none" : "grid";

    bindFavoriteButtons(carGrid);
    bindDetailsButtons(carGrid);
}

function bindDetailsButtons(container = document) {
    container.querySelectorAll(".view-details").forEach(button => {
        button.addEventListener("click", () => {
            openCarModal(Number(button.dataset.id));
        });
    });
}

/* ------------------------------------------
   7. BRAND FILTERS
------------------------------------------ */

document.querySelectorAll("[data-brand]").forEach(button => {
    button.addEventListener("click", () => {
        const brand = button.dataset.brand;

        selectedBrand = brand;
        favoritesOnly = false;

        document.querySelectorAll(".filter-btn[data-brand]").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.brand === brand);
        });

        document.getElementById("favoritesFilter").classList.remove("active");

        renderCars();

        document.getElementById("cars").scrollIntoView({
            behavior: "smooth"
        });
    });
});

/* ------------------------------------------
   8. SEARCH & SORT
------------------------------------------ */

document.getElementById("searchInput").addEventListener("input", event => {
    searchTerm = event.target.value;
    renderCars();
});

document.getElementById("sortSelect").addEventListener("change", renderCars);

document.getElementById("globalSearch").addEventListener("input", event => {
    const value = event.target.value;

    document.getElementById("searchInput").value = value;
    searchTerm = value;

    renderCars();
});

document.getElementById("searchToggle").addEventListener("click", () => {
    document.getElementById("searchPanel").classList.toggle("active");

    if (document.getElementById("searchPanel").classList.contains("active")) {
        document.getElementById("globalSearch").focus();
    }
});

document.getElementById("closeSearch").addEventListener("click", () => {
    document.getElementById("searchPanel").classList.remove("active");
});

/* ------------------------------------------
   9. FAVORITES FILTER
------------------------------------------ */

document.getElementById("favoritesFilter").addEventListener("click", () => {
    favoritesOnly = !favoritesOnly;

    document.getElementById("favoritesFilter").classList.toggle(
        "active",
        favoritesOnly
    );

    selectedBrand = "all";

    document.querySelectorAll(".filter-btn[data-brand]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.brand === "all");
    });

    renderCars();
});

document.getElementById("favoritesShortcut").addEventListener("click", () => {
    favoritesOnly = true;
    selectedBrand = "all";

    document.getElementById("favoritesFilter").classList.add("active");

    document.querySelectorAll(".filter-btn[data-brand]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.brand === "all");
    });

    renderCars();

    document.getElementById("cars").scrollIntoView({
        behavior: "smooth"
    });
});

/* ------------------------------------------
   10. RESET FILTERS
------------------------------------------ */

function resetFilters() {
    selectedBrand = "all";
    favoritesOnly = false;
    searchTerm = "";

    document.getElementById("searchInput").value = "";
    document.getElementById("globalSearch").value = "";
    document.getElementById("sortSelect").value = "default";

    document.querySelectorAll(".filter-btn[data-brand]").forEach(button => {
        button.classList.toggle("active", button.dataset.brand === "all");
    });

    document.getElementById("favoritesFilter").classList.remove("active");

    renderCars();
}

document.getElementById("resetFilters").addEventListener("click", resetFilters);
document.getElementById("emptyReset").addEventListener("click", resetFilters);

/* ------------------------------------------
   11. CAROUSEL
------------------------------------------ */

function renderCarousel() {
    carouselTrack.innerHTML = featuredCars.map((car, index) => `
        <div class="feature-slide">
            <img
                src="${escapeHTML(car.image)}"
                alt="${escapeHTML(car.name)}"
                onerror="fallbackImage(this)"
            >

            <div class="feature-info">
                <p class="eyebrow">0${index + 1} / EXCLUSIVE COLLECTION</p>
                <h3>${escapeHTML(car.name)}</h3>

                <p>${escapeHTML(car.description)}</p>

                <div class="feature-price">${formatPrice(car.price)}</div>

                <button class="btn btn-primary feature-detail" data-id="${car.id}">
                    EXPLORE VEHICLE <span>↗</span>
                </button>
            </div>
        </div>
    `).join("");

    carouselDots.innerHTML = featuredCars.map((car, index) => `
        <button
            class="carousel-dot ${index === currentSlide ? "active" : ""}"
            data-slide="${index}"
            aria-label="Slide ${index + 1}"
        ></button>
    `).join("");

    updateCarousel();

    document.querySelectorAll(".feature-detail").forEach(button => {
        button.addEventListener("click", () => {
            openCarModal(Number(button.dataset.id));
        });
    });

    document.querySelectorAll(".carousel-dot").forEach(dot => {
        dot.addEventListener("click", () => {
            currentSlide = Number(dot.dataset.slide);
            updateCarousel();
            restartCarousel();
        });
    });
}

function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    document.querySelectorAll(".carousel-dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });

    carouselCounter.textContent =
        `${String(currentSlide + 1).padStart(2, "0")} / ${String(featuredCars.length).padStart(2, "0")}`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % featuredCars.length;
    updateCarousel();
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + featuredCars.length) % featuredCars.length;
    updateCarousel();
}

document.getElementById("nextSlide").addEventListener("click", () => {
    nextSlide();
    restartCarousel();
});

document.getElementById("prevSlide").addEventListener("click", () => {
    previousSlide();
    restartCarousel();
});

function startCarousel() {
    clearInterval(carouselTimer);

    carouselTimer = setInterval(nextSlide, 5000);
}

function stopCarousel() {
    clearInterval(carouselTimer);
}

function restartCarousel() {
    startCarousel();
}

const carousel = document.getElementById("carousel");

carousel.addEventListener("mouseenter", stopCarousel);
carousel.addEventListener("mouseleave", startCarousel);

/* Touch / mouse swipe */

let pointerStartX = 0;
let pointerEndX = 0;
let isDragging = false;

carousel.addEventListener("pointerdown", event => {
    pointerStartX = event.clientX;
    pointerEndX = event.clientX;
    isDragging = true;
});

carousel.addEventListener("pointermove", event => {
    if (!isDragging) return;
    pointerEndX = event.clientX;
});

carousel.addEventListener("pointerup", () => {
    if (!isDragging) return;

    const distance = pointerEndX - pointerStartX;

    if (Math.abs(distance) > 60) {
        if (distance < 0) {
            nextSlide();
        } else {
            previousSlide();
        }

        restartCarousel();
    }

    isDragging = false;
});

carousel.addEventListener("pointercancel", () => {
    isDragging = false;
});

/* ------------------------------------------
   12. CAR DETAILS MODAL
------------------------------------------ */

function openCarModal(carId) {
    const car = cars.find(vehicle => vehicle.id === carId);

    if (!car) return;

    modalBody.innerHTML = `
        <img
            class="modal-car-image"
            src="${escapeHTML(car.image)}"
            alt="${escapeHTML(car.name)}"
            onerror="fallbackImage(this)"
        >

        <div class="modal-car-info">
            <p class="eyebrow">${escapeHTML(car.brand)} · ${car.year}</p>

            <h2>${escapeHTML(car.name)}</h2>

            <div class="modal-price">${formatPrice(car.price)}</div>

            <p class="modal-description">${escapeHTML(car.description)}</p>

            <div class="modal-spec-grid">
                <div class="modal-spec">
                    <span>ENGINE</span>
                    <strong>${escapeHTML(car.engine)}</strong>
                </div>

                <div class="modal-spec">
                    <span>POWER</span>
                    <strong>${escapeHTML(car.power)}</strong>
                </div>

                <div class="modal-spec">
                    <span>TOP SPEED</span>
                    <strong>${car.speed} km/h</strong>
                </div>

                <div class="modal-spec">
                    <span>0–100 KM/H</span>
                    <strong>${car.acceleration} sec</strong>
                </div>

                <div class="modal-spec">
                    <span>YEAR</span>
                    <strong>${car.year}</strong>
                </div>

                <div class="modal-spec">
                    <span>FUEL TYPE</span>
                    <strong>${escapeHTML(car.fuel)}</strong>
                </div>
            </div>

            <p class="modal-description">
                Price is an estimated market value. Actual prices may vary
                depending on mileage, condition, specification, location
                and availability.
            </p>

            <a href="#contact" class="btn btn-primary modal-contact">
                INQUIRE ABOUT THIS VEHICLE <span>↗</span>
            </a>
        </div>
    `;

    carModal.classList.add("active");
    carModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const contactButton = modalBody.querySelector(".modal-contact");

    contactButton.addEventListener("click", closeModal);
}

function closeModal() {
    carModal.classList.remove("active");
    carModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});

/* ------------------------------------------
   13. MOBILE MENU
------------------------------------------ */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

/* ------------------------------------------
   14. NAVBAR SCROLL
------------------------------------------ */

const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ------------------------------------------
   15. REVEAL ANIMATIONS
------------------------------------------ */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

/* ------------------------------------------
   16. STAT COUNTER ANIMATION
------------------------------------------ */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(target * eased);

            counter.textContent = value.toLocaleString("en-US");

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString("en-US");
            }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(counter);
    });
}, {
    threshold: 0.4
});

counters.forEach(counter => counterObserver.observe(counter));

/* ------------------------------------------
   17. CONTACT FORM VALIDATION
------------------------------------------ */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.length < 2) {
        formStatus.textContent = "Please enter your full name.";
        return;
    }

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
    }

    if (phone && !/^[+()\-\d\s]{7,20}$/.test(phone)) {
        formStatus.textContent = "Please enter a valid phone number.";
        return;
    }

    if (message.length < 10) {
        formStatus.textContent = "Message must be at least 10 characters.";
        return;
    }

    // Frontend-only form:
    // No server/email integration is configured.
    formStatus.textContent =
        "Your form is valid! Backend integration is required to send your message.";

    showToast("Form validated successfully!");
    contactForm.reset();
});

/* ------------------------------------------
   18. FOOTER BRAND LINKS
------------------------------------------ */

document.querySelectorAll("[data-footer-brand]").forEach(link => {
    link.addEventListener("click", () => {
        const brand = link.dataset.footerBrand;

        selectedBrand = brand;
        favoritesOnly = false;
        searchTerm = "";

        document.getElementById("searchInput").value = "";
        document.getElementById("sortSelect").value = "default";

        document.querySelectorAll(".filter-btn[data-brand]").forEach(button => {
            button.classList.toggle("active", button.dataset.brand === brand);
        });

        document.getElementById("favoritesFilter").classList.remove("active");

        renderCars();
    });
});

/* ------------------------------------------
   19. YEAR
------------------------------------------ */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();

/* ------------------------------------------
   20. INITIALIZATION
------------------------------------------ */

function initializeApp() {
    updateFavoriteCount();
    renderCars();
    renderCarousel();
    startCarousel();

    // Remove loading screen
    setTimeout(() => {
        document.getElementById("loader").classList.add("hidden");
    }, 500);
}

window.addEventListener("load", initializeApp);
