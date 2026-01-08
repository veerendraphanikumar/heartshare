document.getElementById('donationForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Thank you for your donation!');
  this.reset();
});
