// Open popup
function openPopup(plan) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-plan").innerText = `You selected the "${plan}" plan. We’ll contact you soon!`;
}

// Close popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Scroll to top
window.onscroll = function () {
  const scrollButton = document.querySelector(".scroll-top");
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollButton.style.display = "block";
  } else {
    scrollButton.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
