// Read More functionality
document.addEventListener("DOMContentLoaded", function () {
    const readMoreBtn = document.getElementById("read-more-btn");
    if (readMoreBtn) {
        readMoreBtn.addEventListener("click", function () {
            const overview = document.querySelector(".overview");
            overview.classList.toggle("expanded");
            this.textContent = overview.classList.contains("expanded") 
                ? "Read Less" 
                : "Read More";
        });
    }
});