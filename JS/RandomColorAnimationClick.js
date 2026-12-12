function RandHue(){
    let hue = Math.floor(Math.random()*360);
    Glow[0].style.setProperty("--glint-color", `hsl(${hue}, 90%, 65%)`);
}

let Glow = document.getElementsByClassName("Letter-Glow");

if(Glow[0]){
    Glow[0].addEventListener("click", RandHue);
}