// Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    const slides = [
        {
            title: "Working with EcoBuild was an exceptional experience. They delivered our corporate headquarters on time and under budget, while exceeding our sustainability goals. The building has reduced our energy costs by 40%!",
            person: "- Jennifer Williams, CEO of TechForward"
        },
        {
            title: "EcoBuild transformed our school into a sustainable learning environment. The students love the natural lighting and outdoor classrooms.",
            person: "- Robert Martinez, Principal of Harmony Elementary"
        },
        {
            title: "Their innovative approach to green construction helped us achieve our environmental targets while creating beautiful, functional spaces.",
            person: "- Lisa Thompson, Property Developer"
        }
    ];

    const sliderContainer = document.querySelector(".slider-container");
    const dotsContainer = document.querySelector(".dots-container");

    // Create slides and dots
    slides.forEach((slide, index) => {
        const { title, person } = slide;

        // Create slide element
        const slideDiv = document.createElement("div");
        slideDiv.className = `slide ${index === 0 ? "active" : ""}`;
        slideDiv.setAttribute("data-index", index);
        
        slideDiv.innerHTML = `
            <p class="title">${title}</p>
            <span class="person">${person}</span>
        `;
        
        sliderContainer.appendChild(slideDiv);

        // Create dot element
        const dotDiv = document.createElement("div");
        dotDiv.className = `dot ${index === 0 ? "active" : ""}`;
        dotDiv.setAttribute("data-index", index);
        dotsContainer.appendChild(dotDiv);
    });

    // Add click event listeners to dots
    const dots = document.querySelectorAll(".dot");
    const slidesItems = document.querySelectorAll(".slide");

    dots.forEach((dot) => {
        dot.addEventListener("click", function(e) {
            const targetElement = e.currentTarget;
            const index = targetElement.getAttribute("data-index");

            // Remove active class from all dots and slides
            dots.forEach(dot => dot.classList.remove("active"));
            slidesItems.forEach(slide => slide.classList.remove("active"));

            // Add active class to clicked dot and corresponding slide
            targetElement.classList.add("active");
            slidesItems[index].classList.add("active");
        });
    });
});


// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');

    // Toggle mobile menu
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenu.classList.add('hidden');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenu.contains(event.target) && !mobileMenuButton.contains(event.target)) {
            mobileMenu.classList.remove('active');
            mobileMenu.classList.add('hidden');
        }
    });

    // Close mobile menu on window resize (if resized to desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            mobileMenu.classList.remove('active');
            mobileMenu.classList.add('hidden');
        }
    });
});