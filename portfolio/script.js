// =========================================
// CONFIGURATION
// =========================================
const PROFILE_URL = 'profile.json';
const GOOGLE_FORM_URL = "PASTE_GOOGLE_FORM_LINK_HERE"; // User to replace this

// =========================================
// DOM ELEMENTS
// =========================================
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

// =========================================
// THEME MANAGEMENT
// =========================================
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// =========================================
// DATA FETCHING & UI POPULATION
// =========================================
// =========================================
// DATA
// =========================================
const profileData = {
    "name": "Mudit Agrawal",
    "headline": "IIIT Bhopal ’29 | B.Tech IT | 2 ⭐ @CodeChef | C++ & DSA | Competitive Programming | Problem Solver",
    "location": "Bhopal, Madhya Pradesh, India",
    "email": "muditagrawal06@gmail.com",
    "links": {
        "linkedin": "https://www.linkedin.com/in/mudit-agrawal-906736384",
        "instagram": "",
        "topmate": "",
        "github": ""
    },
    "about": "I’m a first-year B.Tech IT student at IIIT Bhopal (Batch of ‘29), passionate about building a strong foundation in programming and problem solving. Currently learning C++ and exploring Data Structures & Algorithms (DSA) while practicing regularly on CodeChef(2⭐) and LeetCode(150+ solved). I enjoy solving challenges, improving my logic, and growing step-by-step in the field of competitive programming. My goal is to strengthen my coding fundamentals and prepare for future opportunities in software development. Always open to connect, learn, and collaborate with like-minded learners and tech enthusiasts.",
    "skills": [
        "Competitive Programming",
        "DSA",
        "C++"
    ],
    "experience": [],
    "projects": [],
    "education": [
        {
            "institution": "Indian Institute of Information Technology Bhopal",
            "degree": "Btech , Information Technology",
            "dates": "August 2025 - August 2029"
        },
        {
            "institution": "Sharda Vidhya Mandir Bhopal",
            "degree": "",
            "dates": "April 2024 - March 2025"
        },
        {
            "institution": "Campion School Bhopal",
            "degree": "",
            "dates": "April 2011 - April 2023"
        }
    ],
    "certifications": [
        "Certificate of Participation - IDEATHON",
        "Certificate of Participation - Inter IIIT Hackathon Udbhav",
        "Second rank - First line of code (FLOC)",
        "Certificate of Participation – HackXios 2k25"
    ]
};

function init() {
    populateHero(profileData);
    populateSkills(profileData.skills);
    populateExperience(profileData.experience);
    populateProjects(profileData.projects);
    populateFooter(profileData);
}

function populateHero(data) {
    document.getElementById('nav-name').textContent = data.name || 'Portfolio';
    document.getElementById('hero-name').textContent = data.name || 'Creator';
    document.getElementById('hero-headline').textContent = data.headline || 'Web Developer';
    document.getElementById('hero-about').textContent = data.about || '';

    const socialContainer = document.getElementById('social-container');
    socialContainer.innerHTML = '';

    const links = data.links || {};

    const socialMap = [
        { key: 'linkedin', icon: 'fab fa-linkedin', title: 'LinkedIn' },
        { key: 'instagram', icon: 'fab fa-instagram', title: 'Instagram' },
        { key: 'topmate', icon: 'fas fa-arrow-up-right-from-square', title: 'Topmate' } // Using generic icon if topmate specific not available in free font awesome
    ];

    socialMap.forEach(item => {
        if (links[item.key]) {
            const a = document.createElement('a');
            a.href = links[item.key];
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'social-icon';
            a.title = item.title;
            a.innerHTML = `<i class="${item.icon}"></i>`;
            socialContainer.appendChild(a);
        }
    });
}

function populateSkills(skills) {
    const container = document.getElementById('skills-container');
    container.innerHTML = '';

    if (!skills || skills.length === 0) return;

    skills.forEach(skill => {
        const span = document.createElement('span');
        span.className = 'skill-pill';
        span.textContent = skill;
        container.appendChild(span);
    });
}

function populateExperience(experience) {
    const container = document.getElementById('experience-container');
    container.innerHTML = '';

    if (!experience || experience.length === 0) return;

    experience.forEach(exp => {
        const card = document.createElement('div');
        card.className = 'experience-card';
        card.innerHTML = `
            <div class="exp-header">
                <div>
                    <h3 class="exp-role">${exp.role}</h3>
                    <div class="exp-company">${exp.company}</div>
                </div>
                <span class="exp-date">${exp.duration}</span>
            </div>
            <p class="exp-desc">${exp.description}</p>
        `;
        container.appendChild(card);
    });
}

function populateProjects(projects) {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    if (!projects || projects.length === 0) {
        // Show TODO card
        container.innerHTML = `
            <div class="project-card">
                <div class="project-content">
                    <h3 class="project-title">Project Coming Soon</h3>
                    <p class="project-desc">I am currently working on something amazing. Stay tuned!</p>
                    <div class="project-tags">
                        <span class="tag">TODO</span>
                    </div>
                </div>
            </div>
        `;
        return;
    }

    projects.forEach(project => {
        const tagsHtml = project.techStack ? project.techStack.map(tag => `<span class="tag">${tag}</span>`).join('') : '';

        const card = document.createElement('div');
        card.className = 'project-card';

        // Check if link exists and is valid
        const linkHtml = project.link && project.link !== '#'
            ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">View Project <i class="fas fa-arrow-right"></i></a>`
            : '';

        card.innerHTML = `
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-tags">${tagsHtml}</div>
                ${linkHtml}
            </div>
        `;
        container.appendChild(card);
    });
}

function populateFooter(data) {
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('footer-name').textContent = data.name || 'Me';
}

// =========================================
// CONTACT SECTION LOGIC
// =========================================
const contactBtn = document.getElementById('contact-btn');
const formContainer = document.getElementById('form-container');

contactBtn.addEventListener('click', () => {
    // 1. Open in new tab
    if (GOOGLE_FORM_URL && GOOGLE_FORM_URL !== "PASTE_GOOGLE_FORM_LINK_HERE") {
        window.open(GOOGLE_FORM_URL, '_blank');

        // 2. Embed if it's a valid docs.google.com/forms link
        if (GOOGLE_FORM_URL.includes("docs.google.com/forms")) {
            // Clean container
            formContainer.innerHTML = '';

            const iframe = document.createElement('iframe');
            iframe.src = GOOGLE_FORM_URL + "?embedded=true";
            iframe.width = "640";
            iframe.height = "800";
            iframe.frameBorder = "0";
            iframe.marginHeight = "0";
            iframe.marginWidth = "0";
            iframe.textContent = "Loading…";

            formContainer.appendChild(iframe);
            contactBtn.style.display = 'none'; // Optional: hide button if embedded? Or keep it. 
            // Constraint says "Open in NEW TAB", and also "Embed iframe ONLY if...".
            // It doesn't say NOT to embed if we opened in new tab.
        }
    } else {
        alert("Please configure the Google Form URL in script.js");
    }
});

// =========================================
// INTERACTION & ANIMATIONS
// =========================================

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    if (mobileMenu.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.querySelector('i').classList.remove('fa-times');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});

// Navbar Active State on Scroll
window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Offset for sticky navbar height (70px)
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });

    // Mobile menu active state
    document.querySelectorAll('.mobile-menu a').forEach(a => {
        // Reset styling or handle if needed
    });
});

// Scroll Reveal Animation (Intersection Observer)
const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-reveal');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.hidden-reveal').forEach(el => {
    observer.observe(el);
});

// Initial Load
init();
