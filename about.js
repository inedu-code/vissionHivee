// Toggle mobile menu
        const menuIcon = document.getElementById('menuIcon');
        const navLinks = document.querySelector('.nav-links');
        
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = menuIcon.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Team slider functionality
        const teamMembers = document.querySelectorAll('.team-member');
        const teamDots = document.querySelectorAll('.team-dot');
        const teamTrack = document.querySelector('.team-track');
        let currentTeamSlide = 0;
        let slidesToShow = 4;
        let autoSlideInterval;

        // Determine how many slides to show based on screen width
        function updateSlidesToShow() {
            if (window.innerWidth < 480) {
                slidesToShow = 1;
            } else if (window.innerWidth < 768) {
                slidesToShow = 2;
            } else if (window.innerWidth < 1024) {
                slidesToShow = 3;
            } else {
                slidesToShow = 4;
            }
            showTeamSlide(currentTeamSlide);
        }

        function showTeamSlide(index) {
            // Hide all team members
            teamMembers.forEach(member => member.classList.remove('active'));
            
            // Calculate the transform value based on current index and slides to show
            const transformValue = -index * (100 / slidesToShow);
            teamTrack.style.transform = `translateX(${transformValue}%)`;
            
            // Show the active slides
            for (let i = index; i < index + slidesToShow; i++) {
                if (teamMembers[i]) {
                    teamMembers[i].classList.add('active');
                }
            }
            
            // Update dots
            teamDots.forEach(dot => dot.classList.remove('active'));
            const dotIndex = Math.floor(index / slidesToShow);
            if (teamDots[dotIndex]) {
                teamDots[dotIndex].classList.add('active');
            }
            
            currentTeamSlide = index;
        }

        // Add click events to dots
        teamDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                resetAutoSlide();
                showTeamSlide(index * slidesToShow);
            });
        });

        // Auto slide function
        function autoSlide() {
            let nextSlide = currentTeamSlide + slidesToShow;
            if (nextSlide >= teamMembers.length) {
                nextSlide = 0;
            }
            showTeamSlide(nextSlide);
        }

        // Set up auto slide
        function startAutoSlide() {
            autoSlideInterval = setInterval(autoSlide, 4000);
        }

        // Reset auto slide timer
        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        // Initialize the slider
        window.addEventListener('load', () => {
            updateSlidesToShow();
            startAutoSlide();
        });

        // Update on window resize
        window.addEventListener('resize', () => {
            updateSlidesToShow();
        });