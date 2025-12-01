const navBtn = document.getElementById("navBtn");
const navList = document.getElementById("navList");

navBtn.addEventListener('click', () => {
    navList.classList.toggle("nav-list-container")
})