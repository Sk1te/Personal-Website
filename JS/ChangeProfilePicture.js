const profileButton = document.getElementById("profileButton");
const profileInput = document.getElementById("profileInput");

function showPhoto(element) {
    const initial = Array.from(currentUser.name)[0].toUpperCase();

    element.textContent = initial;

    if (!currentUser.photo) return;

    const img = new Image();

    img.alt = currentUser.name;

    img.onerror = () => {
        element.textContent = initial;
    };

    img.src = currentUser.photo;
    element.replaceChildren(img);
}

form.addEventListener("submit", () => {
    showPhoto(profileButton);
});

profileButton.addEventListener("click", () => {
    profileInput.click();
});

profileInput.addEventListener("change", async () => {
    const file = profileInput.files[0];

    if (!file) return;

    profileInput.value = "";

    const url = URL.createObjectURL(file);
    const preview = new Image();

    preview.src = url;

    try {
        await preview.decode();
    } catch {
        URL.revokeObjectURL(url);
        alert("Please choose a valid image.");
        return;
    }

    const oldPhoto = currentUser.photo;

    currentUser.photo = url;

    showPhoto(profileButton);

    document.querySelectorAll("#messages .avatar").forEach(avatar => {
        if (avatar.title === currentUser.name) {
            showPhoto(avatar);
        }
    });

    if (oldPhoto) {
        URL.revokeObjectURL(oldPhoto);
    }
});