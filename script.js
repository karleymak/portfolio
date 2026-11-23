(function(){
    'use strict';
    console.log('reading js');

    VanillaTilt.init(document.querySelectorAll(".thumbnail"), {
        max: 8,
        speed: 400,
        scale: 1.02,
        glare: true,
        "max-glare": 0.15
    });
    

    const burger = document.querySelector(".burger");
    const overlay = document.querySelector(".nav-overlay");
    const closeBtn = document.querySelector(".close");
    const img = document.querySelector('.spin-zoom');
    const nameEl = document.getElementById('name');

    img.addEventListener('click', () => {
        img.classList.toggle('active');
        nameEl.classList.toggle('active');
    });


    burger.addEventListener("click", () => {
        overlay.classList.add("open");
    });

    closeBtn.addEventListener("click", () => {
        overlay.classList.remove("open");
    });

    const navbars = document.querySelectorAll(".reg-nav");

    window.addEventListener("scroll", () => {
        navbars.forEach((navbar) => {
            if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
            } else {
            navbar.classList.remove("scrolled");
            }
        });
    });

    const buttons = document.querySelectorAll("#filters button");
    const projects = document.querySelectorAll(".project");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            projects.forEach(project => {

                if (filter === "all" || project.dataset.category === filter) {
                    project.style.display = "";
                } else {
                    project.style.display = "none";
                }

            });
        });
    });

    const dividers = document.querySelectorAll(".divider");

    const colors = [
    "#e5a832",
    "#a83236",
    "#818aa3",
    "#c1b67a"
    ];

    const squareSize = 12;

    dividers.forEach((divider) => {

    const numberOfSquares = Math.ceil(window.innerWidth / squareSize);

    for (let i = 0; i < numberOfSquares; i++) {

        const square = document.createElement("div");

        square.classList.add("square");

        const color = colors[Math.floor(Math.random() * colors.length)];

        square.style.backgroundColor = color;

        divider.appendChild(square);
    }

    gsap.from(divider.querySelectorAll(".square"), {
        scaleY: 0,
        transformOrigin: "center bottom",
        duration: 0.7,
        ease: "power3.out",
        stagger: {
        each: 0.01,
        from: "center"
        }
    });

});


    const switchEl = document.querySelector("#switch");
    const icon = document.querySelector("#switch i");

    switchEl.addEventListener("click", () => {
        icon.classList.toggle("fa-toggle-on");
        icon.classList.toggle("fa-toggle-off");
    });

    




    

    

    
    
    







})();