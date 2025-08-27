// Carousel data - you can edit/add items here
const carouselData = new Map([
    [1, {
        imageUrl: "images/Image_fx.jpg",
        title: "Immersive Workouts",
        description: "Step into virtual worlds that make exercise exciting - from running on alien terrains to boxing in zero gravity"
    }],
    [2, {
        imageUrl: "images/Image_fx2.jpg", // Change to your image path
        title: "Performance Metrics",
        description: "Track calories, heart rate, and performance in real time, so you always know how far you've come."
    }],
    [3, {
        imageUrl: "images/Image_fx3.jpg", // Change to your image path
        title: "Global Community",
        description: "Connect, compete, and collaborate with fitness lovers across the globe in shared VR spaces."
    }],
    [4, {
        imageUrl: "images/Image_fx4.jpg", // Change to your image path
        title: "Adaptive Training",
        description: "Smart AI coaches that adapt your workouts to match your goals — whether it’s endurance, strength, or fun"
    }]
]);


document.addEventListener('DOMContentLoaded', function() {
    const tl = gsap.timeline({delay:1});
    let split = SplitText.create(".hero-text p", {
        type:"chars,words,lines",
        mask: "lines"
    });
    tl.from(".hero-text h1", {
        x: -500, 
        duration: 1,
    }, "start");
    tl.set(".hero-text h1", { clearProps: "all" })

    tl.from(split.words, {
        y: 50,
        opacity: 0,
        duration: 0.5, 
        ease: "power4",
        stagger: 0.02,
        onComplete: () => split.revert()
    });

    tl.from(".cta-button", {
        x: -500, 
        duration: 1,
    }, "start");
    tl.set(".cta-button", { clearProps: "all" })

    tl.from(".navbar", {
        y: -300,
        duration: 1,
    });
    tl.set(".navbar", { clearProps: "all" })

    // Vr set
    tl.from(".vr-image", {
        opacity: 0,
        scale: 0,
        duration: 0.5,
    });
    tl.set(".vr-image", { clearProps: "all" })

    tl.from(".bubble-1", {
        scale: 0,
        duration: 0.5,
        ease: "back.out(1.5)",
        delay:0.5
    })
    tl.set(".bubble-1", { clearProps: "all" })
    tl.from(".bubble-2", {
        scale: 0,
        duration: 0.5,
        ease: "back.out(1.5)",
    })
    tl.set(".bubble-2", { clearProps: "all" })
    tl.from(".bubble-3", {
        scale: 0,
        duration: 0.5,
        ease: "back.out(1.5)",
    });
    tl.set(".bubble-3", { clearProps: "all" })
    tl.from(".bubble-4", {
        scale: 0,
        duration: 0.5,
        ease: "back.out(1.5)",
    });
    tl.set(".bubble-4", { clearProps: "all" })


    // Wait for Timeline to finish
    setTimeout(() => {
        // Floating bubbles animation enhancement
        const bubbles = document.querySelectorAll('.bubble');
        bubbles.forEach((bubble, index) => {
            bubble.style.animation = `float 3s ease-in-out infinite`
            // Add random movement
            setInterval(() => {
                const randomX = (Math.random() - 0.5) * 20;
                const randomY = (Math.random() - 0.5) * 20;
                
                bubble.style.transform = `translate(${randomX}px, ${randomY}px)`;
            }, 3000 + index * 500);
        });
    }, 8000)

    // ---------------- Initialize carousel-----------------------------
    // Get DOM elements
    const imageElement = document.querySelector('.img-card');
    const counterElement = document.querySelector('.feature-number');
    const titleElement = document.querySelector('.feature-content h3');
    const descriptionElement = document.querySelector('.feature-content p');
    const leftChevron = document.querySelector('.bi-chevron-compact-left');
    const rightChevron = document.querySelector('.bi-chevron-compact-right');
    
    // Set initial state
    let currentIndex = 1;
    const totalItems = carouselData.size;
    
    // Function to update carousel content
    function updateCarousel(index) {
        const data = carouselData.get(index);
        
        if (data) {
            // Fade out image
            imageElement.style.opacity = 0;
            
            // Slide out text
            titleElement.style.transform = 'translateX(-20px)';
            titleElement.style.opacity = 0;
            descriptionElement.style.transform = 'translateX(-20px)';
            descriptionElement.style.opacity = 0;
            counterElement.style.opacity = 0;
            
            // After a short delay, update content and fade in
            setTimeout(() => {
                // Update content
                imageElement.src = data.imageUrl;
                imageElement.alt = data.title;
                counterElement.textContent = index.toString().padStart(2, '0');
                titleElement.textContent = data.title;
                descriptionElement.textContent = data.description;
                
                // Fade in image
                imageElement.style.opacity = 1;
                
                // Slide in text
                titleElement.style.transform = 'translateX(0)';
                titleElement.style.opacity = 1;
                descriptionElement.style.transform = 'translateX(0)';
                descriptionElement.style.opacity = 1;
                counterElement.style.opacity = 1;
            }, 300);
        }
    }
    
    // Add CSS transitions for smooth effects
    function initializeTransitions() {
        const style = document.createElement('style');
        style.textContent = `
            .img-card {
                transition: opacity 0.5s ease-in-out;
            }
            .feature-content h3,
            ..feature-content p,
            .feature-number {
                transition: all 0.3s ease-in-out;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Navigation functions
    function goToNext() {
        if (currentIndex < totalItems) {
            currentIndex++;
            updateCarousel(currentIndex);
        }    
        if (currentIndex === 4) {
            rightChevron.classList.add("default");
        } else {
            rightChevron.classList.remove("default");
        }
        if(currentIndex === 1) {
            leftChevron.classList.add("default");
        } else {
            leftChevron.classList.remove("default");
        };
    };
    
    function goToPrev() {
        if (currentIndex > 1) {
            currentIndex--
            updateCarousel(currentIndex);
        };
 
        if (currentIndex === 4) {
            rightChevron.classList.add("default");
        } else {
            rightChevron.classList.remove("default");
        }
        
        if(currentIndex === 1) {
            leftChevron.classList.add("default");
        } else {
            leftChevron.classList.remove("default");
        };
    };
    
    // Add event listeners to chevrons
    leftChevron.addEventListener('click', goToPrev);
    rightChevron.addEventListener('click', goToNext);
    
    // Initialize transitions and carousel
    initializeTransitions();
    // updateCarousel(currentIndex);

    // Navigation scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile navigation toggle
    const body = document.body;
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const right_nav = document.querySelector(".nav-right");
    const left_nav = document.querySelector(".nav-left");
    const cancel_button = document.querySelector(".x-button")
    const nav_container = document.querySelector(".modal-overlay");
    const logo_container = document.querySelector(".modal-overlay .nav-logo");
    const Links = document.querySelectorAll('.nav-links a');
    
    function open_nav() {
        nav_container.classList.toggle("active");
        gsap.from(right_nav, {
            xPercent: 100,
            duration: 1,
            delay: 1,
        });
        gsap.from(left_nav, {
            xPercent: -100,
            duration: 1,
            delay: 1,
        });
        setTimeout(() => {
            // Revert back to original state
            gsap.set(right_nav, { clearProps: "all" });
            gsap.set(left_nav, { clearProps: "all" });
            nav_container.classList.toggle("show");
            body.style.overflow = 'hidden'; // Prevent scrolling
            setTimeout(() => {
                right_nav.classList.toggle("invisible");
                left_nav.classList.toggle("invisible");
                setTimeout(() => {
                    navLinks.classList.toggle('active');
                    cancel_button.classList.toggle('active');
                    logo_container.classList.toggle('active');
                }, 200)
            }, 300)
        }, 2100);
    };

    function close_nav() {
        navLinks.classList.toggle('active');
        cancel_button.classList.toggle('active');
        logo_container.classList.toggle('active');
        setTimeout(() => {
            right_nav.classList.toggle("invisible");
            left_nav.classList.toggle("invisible");
            setTimeout(() => {
                nav_container.classList.toggle("show");
                gsap.to(right_nav, {
                    xPercent: 100,
                    duration: 1,
                    delay: 1,
                });
                gsap.to(left_nav, {
                    xPercent: -100,
                    duration: 1,
                    delay: 1,
                });
                setTimeout(() => {
                    // Revert back to original state
                    gsap.set(right_nav, { clearProps: "all" });
                    gsap.set(left_nav, { clearProps: "all" });
                    nav_container.classList.toggle("active");
                    body.style.overflow = '';
                }, 2100);
            }, 300);
        }, 100);
    };

    navToggle.addEventListener('click', function() {
        open_nav();
    });

    cancel_button.addEventListener("click", () => {
        close_nav();
    });

    // Open nav-bar when user clicks a link
    for (let nav_link of Links) {
        nav_link.addEventListener("click", () => {
            close_nav();
        });
    };



    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    }, observerOptions);

    // Add loading class and observe elements
    const elementsToAnimate = document.querySelectorAll('.feature-card, .stat-item, .step-card, .testimonial-card');
    
    elementsToAnimate.forEach(element => {
        element.classList.add('loading');
        observer.observe(element);
    });

    // Counter animation for stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                start = target;
                clearInterval(timer);
            }
            
            // Format the number based on target
            let displayValue = Math.floor(start);
            if (target >= 10000) {
                displayValue = Math.floor(start / 1000) + 'K+';
            } else if (element.textContent.includes('%')) {
                displayValue = Math.floor(start) + '%';
            } else if (target >= 100) {
                displayValue = Math.floor(start) + '+';
            }
            
            element.textContent = displayValue;
        }, 16);
    }

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.stats');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = document.querySelectorAll('.stat-number');
                
                // Animate each counter
                animateCounter(statNumbers[0], 15000);
                animateCounter(statNumbers[1], 95);
                animateCounter(statNumbers[2], 600);
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button, .cta-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image img');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        if (heroImage) {
            heroImage.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
    });

    // Add loading state to the page
    // Pricing toggle functionality
    const pricingToggle = document.getElementById('pricing-toggle');
    const monthlyPrices = document.querySelectorAll('.monthly-price');
    const yearlyPrices = document.querySelectorAll('.yearly-price');
    const toggleLabels = document.querySelectorAll('.toggle-label');
    
    if (pricingToggle) {
        pricingToggle.addEventListener('change', function() {
            if (this.checked) {
                // Show yearly prices
                monthlyPrices.forEach(price => price.style.display = 'none');
                yearlyPrices.forEach(price => price.style.display = 'inline');
                toggleLabels[0].classList.remove('active');
                toggleLabels[1].classList.add('active');
            } else {
                // Show monthly prices
                monthlyPrices.forEach(price => price.style.display = 'inline');
                yearlyPrices.forEach(price => price.style.display = 'none');
                toggleLabels[0].classList.add('active');
                toggleLabels[1].classList.remove('active');
            }
        });
        
        // Set initial state
        toggleLabels[0].classList.add('active');
    }

    // Add pricing card hover effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = '#1a1a1a';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = 'transparent';
            }
        });
    });

    // Add loading state to the page
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger initial animations
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero-text h1, .hero-text p, .cta-button');
            heroElements.forEach((element, index) => {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }, 300);
    });


    //scroll watcher
    const scrollProgress = document.createElement('div');
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(scrollProgress);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        scrollProgress.style.width = scrollPercent + '%';
    });
});