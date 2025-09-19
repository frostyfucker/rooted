document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    const backToTopBtn = document.getElementById('backToTopBtn');

    const detailModal = document.getElementById('detailModal');
    const closeButton = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');

    // Dark Mode Toggle
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.setItem('darkMode', 'disabled');
        }
    });

    // Hamburger Menu Toggle
    hamburgerMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close nav menu when a link is clicked (for mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Smooth Scrolling for Navigation Links and CTA Button
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Back to Top Button functionality
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // Show button after scrolling 300px
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Modal functionality
    const openModal = (title, description, imageUrl) => {
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        if (imageUrl) {
            modalImage.src = imageUrl;
            modalImage.style.display = 'block';
        } else {
            modalImage.style.display = 'none'; // Hide image if no URL provided
        }
        detailModal.style.display = 'flex'; // Use flex to center modal-content
        body.style.overflow = 'hidden'; // Prevent scrolling background
    };

    const closeModal = () => {
        detailModal.style.display = 'none';
        body.style.overflow = ''; // Restore scrolling
    };

    // Event listeners for service items
    document.querySelectorAll('.service-item').forEach(item => {
        item.addEventListener('click', () => {
            const title = item.dataset.title;
            const description = item.dataset.description;
            const imageUrl = item.dataset.image; // Service items can also have images
            openModal(title, description, imageUrl);
        });
    });

    // Event listeners for gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const title = item.dataset.title;
            const description = item.dataset.description;
            const imageUrl = item.dataset.image;
            openModal(title, description, imageUrl);
        });
    });

    // Close modal when close button is clicked
    closeButton.addEventListener('click', closeModal);

    // Close modal when clicking outside the modal content
    window.addEventListener('click', (event) => {
        if (event.target === detailModal) {
            closeModal();
        }
    });

    // Close modal when escape key is pressed
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && detailModal.style.display === 'flex') {
            closeModal();
        }
    });
});