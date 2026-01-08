document.getElementById('volunteerForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Thank you for volunteering! We will contact you soon.');
  this.reset();
});
