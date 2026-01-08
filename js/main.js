
const fadeElements = document.querySelectorAll(".fade-in");
const appearOnScroll = () => {
  fadeElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
};
window.addEventListener("scroll", appearOnScroll);
appearOnScroll();


const volunteerForm = document.getElementById('volunteerForm');
const successMessage = document.getElementById('successMessage');
if(volunteerForm){
  volunteerForm.addEventListener('submit', function(e){
    e.preventDefault();
    const phone = document.getElementById('phone').value;
    const phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)){
      alert('Phone number must be exactly 10 digits.');
      return;
    }
    successMessage.style.display = 'block';
    setTimeout(()=>{ successMessage.style.display = 'none'; }, 5000);
    volunteerForm.reset();
  });
}

const donationForm = document.getElementById('donationForm');
if(donationForm){
  donationForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Thank you for your donation!');
    donationForm.reset();
  });
}
