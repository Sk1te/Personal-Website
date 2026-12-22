function Hide(Event){
    if(Event.type == "click" || (Event.key == "Escape" && !Event.repeat)){
        Header.classList.toggle("Hidden");
    }
}

let Header = document.getElementsByTagName("header")[0];
let Button = document.getElementById("Hide");

Button.addEventListener("click", Hide);
document.addEventListener("keydown", Hide);