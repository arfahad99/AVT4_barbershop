document.addEventListener('DOMContentLoaded', () => {
    const hbButton = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navBar = document.getElementById('navbar');
    
    let lastScrollY = window.scrollY;
    
    // Toggle Mobile Menu
    if (hbButton) {
        hbButton.addEventListener('click', () => {
            hbButton.classList.toggle('mobile-menu-active');
            if (mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('flex');
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
            }
        });
    }

    // Scroll Navbar effect
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;
        
        if (Math.abs(scrollY - lastScrollY) < 75) {
            return;
        }
        
        if (scrollY > lastScrollY && scrollY > 0) {
            // Scrolling down
            navBar.style.animation = "slideUp 200ms ease forwards";
        } else {
            // Scrolling up
            navBar.style.animation = "slideDown 200ms ease forwards";
        }
        lastScrollY = scrollY > 0 ? scrollY : 0;
    });
});
