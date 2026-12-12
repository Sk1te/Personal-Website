function ChangeTheme() {
  localStorage.setItem("Theme", Theme.value);
  let SelectedTheme = Theme.value;
  let NavBar = document.getElementsByClassName("TopNav");
  let Background = document.getElementsByTagName("body");
  let Image = document.getElementsByClassName("Photo");

  switch (SelectedTheme) {
    case "Blue":
      NavBar[0].style.backgroundColor = "#101050";
      NavBar[0].style.color = "White";

      Background[0].style.backgroundImage = 'url("Resources/background-index.jpg")';
      if(Image[0]) Image[0].src = "Resources/Me.jpeg";
      break;

    case "Black":
      NavBar[0].style.backgroundColor = "Black";
      NavBar[0].style.color = "White";

      Background[0].style.backgroundImage ='url("Resources/background-indexBlack.jpg")';
      if(Image[0]) Image[0].src = "Resources/Me-Black.jpg";
      break;

    case "White":
      NavBar[0].style.backgroundColor = "White";
      NavBar[0].style.color = "Black";

      Background[0].style.backgroundImage = 'url("Resources/background-indexWhite.jpg")';
      if(Image[0]) Image[0].src = "Resources/Me-White.jpg";
      break;

    case "Purple":
      NavBar[0].style.backgroundColor = "#410241";
      NavBar[0].style.color = "White";

      Background[0].style.backgroundImage = 'url("Resources/background-indexPurple.jpg")';
      if(Image[0]) Image[0].src = "Resources/Me-Purple.jpg";
      break;
  }
}

let Theme = document.getElementById("Theme");
Theme.value = localStorage.getItem("Theme") || "Blue";
ChangeTheme();

Theme.addEventListener("change", ChangeTheme);