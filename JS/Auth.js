const dialog = document.getElementById("authDialog");
const form = document.getElementById("authForm");
const switchMode = document.getElementById("switchMode");

let registering = false;

switchMode.addEventListener("click", () => {
    registering = !registering;

    const title = registering ? "Register" : "Log in";

    document.getElementById("authTitle").textContent = title;
    document.getElementById("authSubmit").textContent = title;

    document.getElementById("emailField").hidden = !registering;
    document.getElementById("photoField").hidden = !registering;

    document.getElementById("password").autocomplete =
        registering ? "new-password" : "current-password";

    switchMode.textContent =
        registering ? "Back to login" : "Create an account";
});

dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
});

dialog.addEventListener("keydown", (event) => {
    event.stopPropagation();
});

const currentUser = {
    name: "Guest",
    photo: null
};

form.addEventListener("submit", () => {
    const username = form.querySelector('input[type="text"]').value.trim();
    const file = form.querySelector('#photoField input').files[0];

    currentUser.name = username || "Guest";
    document.getElementById("nickname").textContent = currentUser.name;
    currentUser.photo = registering && file
        ? URL.createObjectURL(file)
        : null;

    document.body.classList.remove("locked");
    form.reset();
});

dialog.showModal();