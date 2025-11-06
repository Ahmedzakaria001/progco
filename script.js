const themeToggleButton = document.getElementById("theme-toggle");

if (localStorage.getItem("dark-mode") === "enabled") {
    document.body.classList.add("dark-mode");
    document.querySelector(".nav").classList.add("dark-mode");
    document.querySelectorAll(".card").forEach(card => card.classList.add("dark-mode"));
    document.querySelectorAll(".nav-link").forEach(link => link.classList.add("dark-mode"));
    document.querySelectorAll(".carousel-item").forEach(item => item.classList.add("dark-mode"));
    document.querySelector("#cent").classList.add("dark-mode");
    document.querySelectorAll("#hed").forEach(hed => hed.classList.add("dark-mode"));
    themeToggleButton.textContent = " Light Mode";
}

themeToggleButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    document.querySelector(".nav").classList.toggle("dark-mode");
    document.querySelectorAll(".card").forEach(card => card.classList.toggle("dark-mode"));
    document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("dark-mode"));
    document.querySelectorAll(".carousel-item").forEach(item => item.classList.toggle("dark-mode"));
    document.querySelector("#cent").classList.toggle("dark-mode");
    document.querySelectorAll("#hed").forEach(hed => hed.classList.toggle("dark-mode"));

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("dark-mode", "enabled");
        themeToggleButton.textContent = " Light Mode";
    } else {
        localStorage.removeItem("dark-mode");
        themeToggleButton.textContent = " Dark Mode";
    }
});
