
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






