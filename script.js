// Simple form handling

document.getElementById('contactForm').addEventListener('submit', function(e) {

  e.preventDefault();

  const formMessage = document.getElementById('formMessage');

  formMessage.innerText = "✅ Message sent successfully!";

  formMessage.style.color = "green";

  // Show message for 3 seconds then fade out

  setTimeout(() => {

    formMessage.innerText = "";

  }, 3000);

  // Reset form

  this.reset();

});