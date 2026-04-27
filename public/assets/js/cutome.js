
//   smooth scroll 

  // const lenis = new Lenis({
  //   duration: 0.5,
  //   easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  //   direction: 'vertical',
  //   gestureDirection: 'vertical',
  //   smooth: true,
  //   mouseMultiplier: 1,
  //   smoothTouch: false,
  //   touchMultiplier: 1,
  //   infinite: false,
  // })

  // // get scroll value
  // lenis.on('scroll', ({ scroll, limit, velocity, direction, progress }) => {
  //   console.log({ scroll, limit, velocity, direction, progress })
  // })

  // function raf(time) {
  //   lenis.raf(time)
  //   requestAnimationFrame(raf)
  // }

  // requestAnimationFrame(raf)


//   smooth scroll 

// menu active on off

// 1. Shob section ebong nav links gulo select korun
const sections = document.querySelectorAll('section[id]'); // Jei section gulor id ache
const navLinks = document.querySelectorAll('.navbar-menu ul li a');

// 2. Observer options set korun
const options = {
    threshold: 0.6 // Section-er 60% jokhon screen-e ashbe, tokhon active hobe
};

// 3. Observer logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Shob link theke active class remove korun
            navLinks.forEach((link) => link.classList.remove('active'));

            // Sudhu current section-er sathe match kora link-e active class add korun
            const activeLink = document.querySelector(`.navbar-menu ul li a[href*="#${entry.target.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, options);

// 4. Protiti section-ke observe kora shuru korun
sections.forEach((section) => {
    observer.observe(section);
});



// header

const header = document.querySelector('header');
const menuBar = document.querySelector('.menu-bar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        header.classList.add('nav_color');
        menuBar.classList.add('nav_color');
    } else {
        header.classList.remove('nav_color');
        menuBar.classList.remove('nav_color');
    }
});


document.querySelector(".menu i").addEventListener("click", function(){
    document.querySelector(".navbar-menu ul").classList.toggle("top-menu");
});


document.querySelector(".close i").addEventListener("click", function(){
    document.querySelector(".navbar-menu ul").classList.toggle("top-menu");
});

document.querySelector(".menu i").addEventListener("click", function(){
    document.querySelector(".close i").style.display = "block";
    document.querySelector(".menu i").style.display = "none";
});

document.querySelector(".close i").addEventListener("click", function(){
    document.querySelector(".menu i").style.display = "block";
    document.querySelector(".close i").style.display = "none";
});

// sign up menu on off

const signUpBtn = document.querySelector(".signup");
const signUpIcon = document.querySelector(".signup i");
const dropDown = document.querySelector("#dropdown");


signUpBtn.addEventListener('click', function(e){
    if (e.target.closest('#dropdown')) {
        return; 
    }
    e.stopPropagation();
    e.preventDefault();
    dropDown.classList.toggle('topToggle');
    signUpIcon.classList.toggle('rotate');
});






