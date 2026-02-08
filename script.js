console.log("Portfolio loaded successfully");

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to section");
    });
});
