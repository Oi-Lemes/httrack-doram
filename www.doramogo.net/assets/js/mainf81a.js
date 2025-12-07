document.addEventListener("DOMContentLoaded", function() {
    // Menu Burger
    let burger = document.getElementById("burger");
    let menu = document.getElementById("menu");
    if (burger && menu) {
        burger.addEventListener("click", function() {
            menu.classList.toggle("hidden");
            burger.classList.toggle("active");
        });
        document.addEventListener("click", function(e) {
            if (!burger.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.add("hidden");
                burger.classList.remove("active");
            }
        });
    }

    // Search Button
    let searchButton = document.getElementById("searchButton");
    let searchForm = document.getElementById("searchForm");
    if (searchButton && searchForm) {
        searchButton.addEventListener("click", function(e) {
            e.stopPropagation();
            searchForm.classList.toggle("hidden");
            searchButton.classList.toggle("active");
        });
        document.addEventListener("click", function(e) {
            if (!searchButton.contains(e.target) && !searchForm.contains(e.target)) {
                searchForm.classList.add("hidden");
                searchButton.classList.remove("active");
            }
        });
        searchForm.addEventListener("click", function(e) {
            e.stopPropagation();
        });
    }

    // Show More/Less para Sinopse
    let showMoreBtn = document.getElementById("show-more");
    let sinopseText = document.getElementById("sinopse-text");
    
    if (showMoreBtn && sinopseText) {
        // Verifica se o texto precisa do botão verificando a altura real
        const textHeight = sinopseText.scrollHeight;
        const maxHeight = 80; // altura em pixels (aproximadamente 3-4 linhas)
        
        // Se o botão existe no HTML, significa que o PHP já verificou que precisa
        // Mas vamos garantir que a altura também confirme
        if (textHeight > maxHeight) {
            // Mostra o botão se estiver oculto
            if (showMoreBtn.style.display === "none") {
                showMoreBtn.style.display = "block";
            }
            
            // Garante que o texto comece colapsado
            if (!sinopseText.style.maxHeight || sinopseText.style.maxHeight === "none") {
                sinopseText.style.maxHeight = "80px";
                sinopseText.style.overflow = "hidden";
            }
            
            showMoreBtn.addEventListener("click", function(e) {
                e.preventDefault();
                
                if (sinopseText.style.maxHeight === "none" || sinopseText.style.maxHeight === "") {
                    // Contrai o texto
                    sinopseText.style.maxHeight = "80px";
                    sinopseText.style.overflow = "hidden";
                    showMoreBtn.textContent = "Ver Mais";
                } else {
                    // Expande o texto
                    sinopseText.style.maxHeight = "none";
                    sinopseText.style.overflow = "visible";
                    showMoreBtn.textContent = "Ver Menos";
                }
            });
        } else {
            // Se o texto não precisa do botão, remove o estilo de max-height e esconde o botão
            sinopseText.style.maxHeight = "none";
            sinopseText.style.overflow = "visible";
            if (showMoreBtn) {
                showMoreBtn.style.display = "none";
            }
        }
    }
});

// Hero Slider JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Hero Slider
    const heroSliderElement = document.getElementById('hero-slider');
    if (heroSliderElement) {
        // Add loading class initially
        heroSliderElement.classList.add('loading');
        
        // Wait a bit for images to load
        setTimeout(() => {
            const heroSlider = new Swiper('#hero-slider .swiper', {
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                on: {
                    init: function() {
                        // Add loaded class for smooth transition
                        heroSliderElement.classList.remove('loading');
                        heroSliderElement.classList.add('loaded');
                    }
                }
            });
        }, 100);
    }
});