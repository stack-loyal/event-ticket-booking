// Wait for the DOM to be fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {

    // ---  Responsive Navbar ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // Sticky navigation
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // ---  Event Filter & Search ---
    const searchInput = document.getElementById('event-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');

    function filterEvents() {
        const searchTerm = searchInput.value.toLowerCase();
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;

        eventCards.forEach(card => {
            const title = card.dataset.title.toLowerCase();
            const category = card.dataset.category;

            const matchesSearch = title.includes(searchTerm);
            const matchesFilter = (activeFilter === 'all') || (activeFilter === category);

            if (matchesSearch && matchesFilter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('keyup', filterEvents);
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            document.querySelector('.filter-btn.active').classList.remove('active');
            button.classList.add('active');
            // Run filter
            filterEvents();
        });
    });

    // ---  Ticket Booking Form (Price Calculator) ---
    const bookingForm = document.getElementById('booking-form');
    const ticketType = document.getElementById('ticket-type');
    const quantity = document.getElementById('quantity');
    const totalPriceEl = document.getElementById('total-price');

    function calculateTotal() {
        const selectedOption = ticketType.options[ticketType.selectedIndex];
        const price = parseFloat(selectedOption.dataset.price);
        const qty = parseInt(quantity.value);
        const total = price * qty;

        totalPriceEl.textContent = `$${total}`;
    }

    ticketType.addEventListener('change', calculateTotal);
    quantity.addEventListener('input', calculateTotal);

    // ---  Countdown Timer ---
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Set the date for the next major event 
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + 10);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown-timer').innerHTML = "<h4>Event Started!</h4>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call

    // ---  Featured Events Carousel ---
    const featuredSlide = document.querySelector('.carousel-slide');
    const featuredItems = document.querySelectorAll('.carousel-item');
    const nextBtn = document.getElementById('featured-next');
    const prevBtn = document.getElementById('featured-prev');
    let featuredIndex = 0;

    function showFeaturedSlide(index) {
        if (index >= featuredItems.length) { index = 0; }
        if (index < 0) { index = featuredItems.length - 1; }
        featuredSlide.style.transform = `translateX(${-index * 100}%)`;
        featuredIndex = index;
    }

    nextBtn.addEventListener('click', () => showFeaturedSlide(featuredIndex + 1));
    prevBtn.addEventListener('click', () => showFeaturedSlide(featuredIndex - 1));
    // Auto-play
    setInterval(() => showFeaturedSlide(featuredIndex + 1), 1000);

    // --- Modal Handling ---
    const loginModal = document.getElementById('login-modal');
    const bookingModal = document.getElementById('booking-modal');
    
    const loginOpenBtn = document.getElementById('login-open-btn');
    const loginCloseBtn = document.getElementById('login-close-btn');
    
    const bookNowBtns = document.querySelectorAll('.book-now-btn');
    const bookingCloseBtn = document.getElementById('booking-close-btn');

    // Function to open a modal
    function openModal(modal) {
        modal.classList.add('active');
    }

    // Function to close a modal
    function closeModal(modal) {
        modal.classList.remove('active');
    }

    // Login Modal
    loginOpenBtn.addEventListener('click', () => openModal(loginModal));
    loginCloseBtn.addEventListener('click', () => closeModal(loginModal));
    
    // Booking Modal
    bookNowBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            //  Get event title and pass to modal
            const card = e.target.closest('.event-card');
            const title = card.querySelector('h3').textContent;
            document.getElementById('booking-event-title').textContent = `Book Tickets for: ${title}`;
            
            openModal(bookingModal);
        });
    });
    bookingCloseBtn.addEventListener('click', () => closeModal(bookingModal));

    // Close modals by clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === bookingModal) closeModal(bookingModal);
    });

    // ---  Form Validation (Mock) ---
    function handleFormSubmit(formId, message) {
        const form = document.getElementById(formId);
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop actual submission
            
            // Simple validation: check if required fields are filled
            let isValid = true;
            form.querySelectorAll('[required]').forEach(input => {
                if (!input.value) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = 'var(--border-color)';
                }
            });

            if (isValid) {
                alert(message);
                form.reset();
                if(formId === 'booking-form') {
                    closeModal(bookingModal);
                }
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    handleFormSubmit('login-form', 'Login Successful! ');
    handleFormSubmit('booking-form', 'Thank God I am almost done');
    handleFormSubmit('contact-form', 'Message Sent! We will get back to you soon.');
    handleFormSubmit('newsletter-form', 'Subscribed Successfully! ');

    // --- Back to Top Button ---
    const backToTopBtn = document.getElementById('back-to-top-btn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
});