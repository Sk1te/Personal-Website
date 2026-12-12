function KeybindToggle(event){
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;

    if(event.key == "1" || event.key == "2" || event.key == "3" || event.key == "4"){
        let box = document.getElementById("Toggle" + event.key);
        box.click();
    }
}

document.addEventListener("keydown", KeybindToggle);