// Portfolio Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initTypewriter();
    initThemeToggle();
    initSmoothScrolling();
    initMobileMenu();
    initProjectFilter();
    initContactForm();
    initScrollAnimations();
    initActiveNavigation();
    initCopyToClipboard();
});

// Typewriter Effect
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    const text = 'Vansh Sharma';
    let i = 0;
    
    // Clear the text first
    typewriterElement.textContent = '';
    
    function typeWriter() {
        if (i < text.length) {
            typewriterElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Add blinking cursor permanently after typing is complete
            setTimeout(() => {
                typewriterElement.classList.add('typing-complete');
            }, 500);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 1000);
}

// Theme Toggle - Fixed
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // Check for saved theme preference or default to light mode
    let currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply initial theme
    applyTheme(currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', function() {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcon(currentTheme);
        
        // Add a smooth transition effect
        document.body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    });
    
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-color-scheme', theme);
        
        if (theme === 'dark') {
            document.body.style.backgroundColor = 'var(--color-background)';
            document.body.style.color = 'var(--color-text)';
        } else {
            document.body.style.backgroundColor = 'var(--color-background)';
            document.body.style.color = 'var(--color-text)';
        }
    }
    
    function updateThemeIcon(theme) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    // Add smooth scrolling to all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Global scroll to section function
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    mobileMenuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileMenuToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// Project Filter with Enhanced Interaction
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Add click-to-expand functionality for project cards
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            toggleProjectDetails(this);
        });
        
        // Add visual feedback
        card.style.cursor = 'pointer';
    });
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects with animation
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.transform = 'translateY(0)';
                        card.style.opacity = '1';
                    }, 100);
                } else {
                    card.style.transform = 'translateY(20px)';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
    
    function toggleProjectDetails(card) {
        const isExpanded = card.classList.contains('expanded');
        
        // Close all other expanded cards
        projectCards.forEach(c => {
            c.classList.remove('expanded');
            c.style.maxHeight = '';
        });
        
        if (!isExpanded) {
            card.classList.add('expanded');
            card.style.maxHeight = 'none';
            
            // Add expanded visual feedback
            card.style.transform = 'scale(1.02)';
            card.style.zIndex = '10';
            
            showNotification('Click again to collapse project details', 'info');
        } else {
            card.style.transform = '';
            card.style.zIndex = '';
        }
    }
}

// Contact Form Validation - Enhanced
function initContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Real-time validation with immediate feedback
    nameInput.addEventListener('input', () => validateFieldRealTime(nameInput, 'nameError', validateName));
    nameInput.addEventListener('blur', () => validateField(nameInput, 'nameError', validateName));
    
    emailInput.addEventListener('input', () => validateFieldRealTime(emailInput, 'emailError', validateEmail));
    emailInput.addEventListener('blur', () => validateField(emailInput, 'emailError', validateEmail));
    
    subjectInput.addEventListener('input', () => validateFieldRealTime(subjectInput, 'subjectError', validateSubject));
    subjectInput.addEventListener('blur', () => validateField(subjectInput, 'subjectError', validateSubject));
    
    messageInput.addEventListener('input', () => validateFieldRealTime(messageInput, 'messageError', validateMessage));
    messageInput.addEventListener('blur', () => validateField(messageInput, 'messageError', validateMessage));
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields and show errors immediately
        const isNameValid = validateField(nameInput, 'nameError', validateName, true);
        const isEmailValid = validateField(emailInput, 'emailError', validateEmail, true);
        const isSubjectValid = validateField(subjectInput, 'subjectError', validateSubject, true);
        const isMessageValid = validateField(messageInput, 'messageError', validateMessage, true);
        
        if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
            showNotification('Please fix the errors before submitting', 'error');
            return;
        }
        
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            setTimeout(() => {
                showNotification('Message sent successfully!', 'success');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                // Clear all validation states
                [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                    input.classList.remove('success', 'error');
                    const errorId = input.id + 'Error';
                    const errorElement = document.getElementById(errorId);
                    if (errorElement) {
                        errorElement.classList.remove('show');
                    }
                });
            }, 2000);
        }
    });
    
    function validateFieldRealTime(input, errorId, validationFn) {
        const value = input.value.trim();
        if (value.length > 0) {
            validateField(input, errorId, validationFn);
        } else {
            clearError(input, errorId);
        }
    }
    
    function validateField(input, errorId, validationFn, forceShow = false) {
        const errorElement = document.getElementById(errorId);
        const value = input.value.trim();
        const result = validationFn(value);
        
        if (result.isValid) {
            input.classList.remove('error');
            input.classList.add('success');
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.classList.remove('show');
            }
        } else {
            input.classList.remove('success');
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = result.message;
                errorElement.classList.add('show');
            }
            
            // If force show (on submit), ensure error is visible
            if (forceShow && errorElement) {
                errorElement.style.opacity = '1';
                errorElement.style.display = 'block';
            }
        }
        
        return result.isValid;
    }
    
    function clearError(input, errorId) {
        const errorElement = document.getElementById(errorId);
        input.classList.remove('error', 'success');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }
    
    function validateName(name) {
        if (!name) return { isValid: false, message: 'Name is required' };
        if (name.length < 2) return { isValid: false, message: 'Name must be at least 2 characters' };
        if (name.length > 50) return { isValid: false, message: 'Name must be less than 50 characters' };
        return { isValid: true };
    }
    
    function validateEmail(email) {
        if (!email) return { isValid: false, message: 'Email is required' };
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return { isValid: false, message: 'Please enter a valid email address' };
        return { isValid: true };
    }
    
    function validateSubject(subject) {
        if (!subject) return { isValid: false, message: 'Subject is required' };
        if (subject.length < 5) return { isValid: false, message: 'Subject must be at least 5 characters' };
        if (subject.length > 100) return { isValid: false, message: 'Subject must be less than 100 characters' };
        return { isValid: true };
    }
    
    function validateMessage(message) {
        if (!message) return { isValid: false, message: 'Message is required' };
        if (message.length < 10) return { isValid: false, message: 'Message must be at least 10 characters' };
        if (message.length > 1000) return { isValid: false, message: 'Message must be less than 1000 characters' };
        return { isValid: true };
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add animation classes to elements
    const animatedElements = [
        '.about-content',
        '.skills-section',
        '.experience-card',
        '.project-card',
        '.education-card',
        '.contact-card',
        '.contact-form'
    ];
    
    animatedElements.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.classList.add('fade-in');
            el.style.transitionDelay = `${index * 100}ms`;
            observer.observe(el);
        });
    });
}

// Active Navigation Highlighting
function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
}

// Copy to Clipboard
function initCopyToClipboard() {
    // This will be called by the onclick attributes in HTML
    window.copyToClipboard = function(text, element) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(() => {
                showCopySuccess(element);
            }).catch(() => {
                fallbackCopyTextToClipboard(text, element);
            });
        } else {
            fallbackCopyTextToClipboard(text, element);
        }
    };
    
    function fallbackCopyTextToClipboard(text, element) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            showCopySuccess(element);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        } finally {
            document.body.removeChild(textArea);
        }
    }
    
    function showCopySuccess(element) {
        const copyIndicator = element.querySelector('.copy-indicator');
        if (copyIndicator) {
            const originalText = copyIndicator.textContent;
            copyIndicator.textContent = 'Copied!';
            copyIndicator.style.background = 'var(--color-success)';
            
            setTimeout(() => {
                copyIndicator.textContent = originalText;
                copyIndicator.style.background = '';
            }, 2000);
        }
        
        showNotification('Copied to clipboard!', 'success');
    }
}

// Enhanced Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.copy-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    
    // Set background color based on type
    if (type === 'error') {
        notification.style.background = 'var(--color-error)';
    } else if (type === 'info') {
        notification.style.background = 'var(--color-info)';
    } else {
        notification.style.background = 'var(--color-success)';
    }
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Navbar scroll effect with theme awareness
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.nav-bar');
    const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
    
    if (window.scrollY > 50) {
        if (currentTheme === 'dark') {
            navbar.style.background = 'rgba(38, 40, 40, 0.95)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        if (currentTheme === 'dark') {
            navbar.style.background = 'rgba(38, 40, 40, 0.9)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        }
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Parallax effect for floating shapes
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        shape.style.transform = `translateY(${yPos}px)`;
    });
});

// Add smooth hover effects to skill tags
document.addEventListener('DOMContentLoaded', function() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Enhance project card interactions
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('expanded')) {
                this.style.transform = 'translateY(-15px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('expanded')) {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
            }
        });
    });
});

// Enhanced loading animation for the page
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero-content > *');
        heroElements.forEach((el, index) => {
            el.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s both`;
        });
    }, 500);
});

// Add CSS animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    body:not(.loaded) * {
        animation-play-state: paused !important;
    }
    
    .typing-complete::after {
        animation: blink 1s infinite;
    }
    
    .project-card.expanded {
        transform: scale(1.02) !important;
        z-index: 10;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2) !important;
        border-color: var(--color-primary);
    }
    
    .form-error {
        display: block !important;
        min-height: 20px;
    }
    
    .form-error.show {
        opacity: 1 !important;
    }
`;
document.head.appendChild(style);