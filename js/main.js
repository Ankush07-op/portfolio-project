// DOM Elements
const themeToggle = document.querySelector('#theme-toggle');
const htmlElement = document.documentElement;

// Safe LocalStorage Helper
const safeLocalStorage = {
    getItem(key) {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            console.warn("localStorage is not accessible:", e);
            return null;
        }
    },
    setItem(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            console.warn("localStorage is not accessible:", e);
        }
    }
};

// Theme Switcher Logic
if (themeToggle) {
    themeToggle.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        safeLocalStorage.setItem('theme', newTheme);
    });
}

// Immediately Invoked Theme Loader
(() => {
    const savedTheme = safeLocalStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        if (themeToggle) {
            themeToggle.checked = savedTheme === 'dark';
        }
    }
})();

// Project Data
const projects = [
    {
        title: "Portfolio Project",
        description: "A responsive personal portfolio built from scratch using HTML, CSS, and vanilla JavaScript. Features a dynamic theme switcher, custom glassmorphism components, and fluid animations.",
        imageUrl: "images/portfolio-project-pic.png",
        liveUrl: "https://portfolio-project-ankush16.vercel.app/",
        codeUrl: "https://github.com/Ankush07-op/portfolio-project",
        technologies: ["HTML5", "CSS3", "JavaScript"]
    },
    {
        title: "AI & Robotics Workshop Landing Page",
        description: "A single-page enrollment site for a live online AI & Robotics summer workshop for kids (ages 8-14). Includes hero section, workshop overview, curriculum breakdown, lead-capture enquiry form, and FAQ section.",
        imageUrl: "images/1.png",
        liveUrl: "https://ai-robotics-workshop-pied.vercel.app",
        codeUrl: "https://github.com/Ankush07-op/ai-robotics-workshop.git",
        technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"]
    },
    {
        title: "My Blog",
        description: "A responsive personal blog website showcasing posts on web development, technology, and learning.",
        imageUrl: "images/2.png",
        liveUrl: "#",
        codeUrl: "https://github.com/Ankush07-op/my-blog.git",
        technologies: ["HTML5", "CSS3", "JavaScript"]
    },
    {
        title: "SemGuide",
        description: "A student-focused notes sharing platform for uploading, searching, and downloading study materials by semester and subject.",
        imageUrl: "images/3.png",
        liveUrl: "#",
        codeUrl: "https://github.com/Ankush07-op/SemGuide.git",
        technologies: ["HTML5", "CSS3", "JavaScript", "Responsive"]
    }
];

const projectsContainer = document.querySelector('.projects-container');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

// Project Renderer
const renderProjects = () => {
    if (!projectsContainer) return;
    
    let allProjectsHTML = '';
    projects.forEach(project => {
        const techBadges = project.technologies
            .map(tech => `<span class="tech-badge">${tech}</span>`)
            .join('');

        const projectCardHTML = `
            <div class="project-card reveal">
                <div class="project-image-container">
                    <img src="${project.imageUrl}" alt="Screenshot of the ${project.title} project" loading="lazy">
                </div>
                <div class="project-info">
                    <div class="project-tech-tags">${techBadges}</div>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
                <div class="project-links">
                    <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-live">View Project</a>
                    <a href="${project.codeUrl}" target="_blank" rel="noopener noreferrer" class="btn-code">Source Code</a>
                </div>
            </div>`;
        allProjectsHTML += projectCardHTML;
    });
    projectsContainer.innerHTML = allProjectsHTML;
};

// Mobile Navigation Toggler
const initMobileMenu = () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('header nav');
    const header = document.querySelector('header');
    
    if (menuToggle && nav && header) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            header.classList.toggle('nav-open');
        });

        // Close menu when clicking nav links
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                header.classList.remove('nav-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
};

// Scroll Reveal Observer
const initScrollReveal = () => {
    const reveals = document.querySelectorAll('.reveal, section h2, #hero h1, #hero p');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only trigger once
            }
        });
    };

    const observer = new IntersectionObserver(revealCallback, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(element => {
        element.classList.add('reveal'); // Ensure classes exist
        observer.observe(element);
    });
};

// Contact Form Handler
const initContactForm = () => {
    if (!contactForm) return;

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('button[type="submit"]');
        
        formStatus.innerHTML = 'Sending...';
        formStatus.className = 'info';
        formStatus.style.display = 'block';
        submitButton.disabled = true;

        const actionUrl = contactForm.getAttribute('action') || 'https://formspree.io/f/mojobgav';

        fetch(actionUrl, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                formStatus.innerHTML = "Thank you! Your message has been sent successfully.";
                formStatus.className = 'success';
                contactForm.reset();
            } else {
                response.json().then(data => {
                    if (data && Object.hasOwn(data, 'errors')) {
                        formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                    } else {
                        formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
                    }
                    formStatus.className = 'error';
                });
            }
        }).catch(error => {
            formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
            formStatus.className = 'error';
        }).finally(() => {
            submitButton.disabled = false;
        });
    });
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    initMobileMenu();
    initContactForm();
    initScrollReveal();
});