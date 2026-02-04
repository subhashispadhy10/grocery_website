const searchBtn = document.getElementById("searchBtn");
const cartBtn = document.getElementById("cartBtn");
const loginBtn = document.getElementById("loginBtn");
const menuBtn = document.getElementById("menuBtn");

const searchBox = document.querySelector(".search-box");
const cartBox = document.querySelector(".cart-box");
const loginBox = document.querySelector(".login-box");
const nav = document.querySelector(".nav");



searchBtn.onclick = () => {

  searchBox.classList.toggle("active");
};

cartBtn.onclick = () => {

  cartBox.classList.toggle("active");
};

loginBtn.onclick = () => {

  loginBox.classList.toggle("active");
};

menuBtn.onclick = () => {
  nav.classList.toggle("active");

  searchBox.classList.remove("active");
  cartBox.classList.remove("active");
  loginBox.classList.remove("active");
};

var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
 const boxSwiper = new Swiper(".boxSwiper", {
  slidesPerView: "auto",
  spaceBetween: 20,
  grabCursor: true,
});
