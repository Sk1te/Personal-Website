function ChangeTheme() {
  localStorage.setItem("Theme", Theme.value);
  let SelectedTheme = Theme.value;
  let NavBar = document.getElementsByClassName("TopNav")[0];
  let Background = document.getElementsByTagName("body")[0];
  let Image = document.getElementsByClassName("Photo")[0];
  

  switch (SelectedTheme) {
    case "Blue":
      NavBar.style.backgroundColor = "#101050";
      NavBar.style.color = "White";

      Background.style.backgroundImage = 'url("Resources/background-index.jpg")';

      if(Image) {
        Image.style.opacity=0;

        setTimeout(function() {
           Image.src = "Resources/Me.jpeg";
           Image.style.opacity=100;
        },300);
      }

      break;

    case "Black":
      NavBar.style.backgroundColor = "Black";
      NavBar.style.color = "White";

      Background.style.backgroundImage ='url("Resources/background-indexBlack.jpg")';

      if(Image){
        Image.style.opacity=0;
      
        setTimeout(function() {
           Image.src = "Resources/Me-Black.jpg";
           Image.style.opacity=100;
        },300);
      }

      break;

    case "White":
      NavBar.style.backgroundColor = "White";
      NavBar.style.color = "Black";

      Background.style.backgroundImage = 'url("Resources/background-indexWhite.jpg")';

      if(Image){
        Image.style.opacity=0;

        setTimeout(function() {
           Image.src = "Resources/Me-White.jpg";
           Image.style.opacity=100;
        },300);
      }

      break;

    case "Purple":
      NavBar.style.backgroundColor = "#410241";
      NavBar.style.color = "White";

      Background.style.backgroundImage = 'url("Resources/background-indexPurple.jpg")';

      if(Image) {
        Image.style.opacity=0;

        setTimeout(function() {
           Image.src = "Resources/Me-Purple.jpg";
           Image.style.opacity=100;
        },300);
      }

      break;
  }
}

let Theme = document.getElementById("Theme");
Theme.value = localStorage.getItem("Theme") || "Blue";
ChangeTheme();

Theme.addEventListener("change", ChangeTheme);