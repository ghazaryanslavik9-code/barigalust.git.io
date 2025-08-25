// 🌙 Լույս/մութ ռեժիմ
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// 📸 Սլայդեր
let images = ["images/img1.jpg", "images/img2.jpg", "images/img3.jpg"];
let index = 0;

function showSlide() {
  document.getElementById("slide").src = images[index];
}

function nextSlide() {
  index = (index + 1) % images.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + images.length) % images.length;
  showSlide();
}

// 📩 Կապի ձև
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("formMessage").innerText = "✅ Ձեր հաղորդագրությունը ուղարկվեց։";
  this.reset();
});
let slideIndex = 0;
function autoSlide() {
  slideIndex = (slideIndex + 1) % images.length;
  document.getElementById("slide").src = images[slideIndex];
  setTimeout(autoSlide, 3000); // 3 վայրկյանում մեկ փոխվում է
}
autoSlide();


const topBtn = document.getElementById("topBtn");
topBtn.addEventListener("click", () => window.scrollTo({top: 0, behavior: 'smooth'}));
