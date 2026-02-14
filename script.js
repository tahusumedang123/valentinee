let currentSlide = 0;

function nextSlide(){
    currentSlide++;

    if(currentSlide > 2){
        currentSlide = 2;
    }

    document.getElementById("slider").style.transform =
        "translateX(-" + currentSlide * 100 + "vw)";
}

/* LOVE FALLING EFFECT */
function createHeart(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);
