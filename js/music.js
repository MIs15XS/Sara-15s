const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

let playing = false;

function playMusic(){

    music.play().then(()=>{

        playing=true;

        musicButton.innerHTML=
        '<i class="fa-solid fa-volume-high"></i>';

        musicButton.classList.add("music-playing");

    });

}

function pauseMusic(){

    music.pause();

    playing=false;

    musicButton.innerHTML=
    '<i class="fa-solid fa-volume-xmark"></i>';

    musicButton.classList.remove("music-playing");

}

musicButton.addEventListener("click",()=>{

    if(playing){

        pauseMusic();

    }else{

        playMusic();

    }

});