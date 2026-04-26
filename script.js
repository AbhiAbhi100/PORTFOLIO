document.addEventListener('DOMContentLoaded', () => {
    // Highlight active section on scroll
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });

        // Hide scroll indicator on scroll down
        if (window.scrollY > 150) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });

    // Theme toggler implementation
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const icon = themeToggleBtn.querySelector('i');
    
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            icon.classList.remove('ph-sun');
            icon.classList.add('ph-moon');
            document.documentElement.style.setProperty('--bg-color', '#ffffff');
            document.documentElement.style.setProperty('--bg-secondary', '#f8f9fa');
            document.documentElement.style.setProperty('--bg-tertiary', '#e9ecef');
            document.documentElement.style.setProperty('--text-primary', '#111827');
            document.documentElement.style.setProperty('--text-secondary', '#4b5563');
            document.documentElement.style.setProperty('--border-color', 'rgba(0,0,0,0.1)');
            document.documentElement.style.setProperty('--card-border', 'rgba(0,0,0,0.1)');
            
            // Adjust the grid background for light theme
            document.querySelector('.grid-background').style.backgroundImage = `
                linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
            `;
        } else {
            icon.classList.remove('ph-moon');
            icon.classList.add('ph-sun');
            document.documentElement.style.setProperty('--bg-color', '#0d0c14');
            document.documentElement.style.setProperty('--bg-secondary', '#131219');
            document.documentElement.style.setProperty('--bg-tertiary', '#1a1922');
            document.documentElement.style.setProperty('--text-primary', '#ededed');
            document.documentElement.style.setProperty('--text-secondary', '#908eaa');
            document.documentElement.style.setProperty('--border-color', 'rgba(255, 255, 255, 0.08)');
            document.documentElement.style.setProperty('--card-border', 'rgba(255, 255, 255, 0.05)');
            
            // Revert grid background for dark theme
            document.querySelector('.grid-background').style.backgroundImage = `
                linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
            `;
        }
    });
});
