const btn = document.getElementById("openInvitation");
const countdown = document.querySelector(".countdown-section");

btn.addEventListener("click", () => {

    playMusic();

    btn.style.display="none";

    musicButton.classList.remove("hidden-music");
    musicButton.classList.add("show-music");

    countdown.scrollIntoView({

        behavior:"smooth"

    });

});



/*==============================
    ANIMACIONES AL SCROLL
==============================*/

const sections = document.querySelectorAll(

    ".card, .countdown-section, .message-card"

);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: .20

});

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});
