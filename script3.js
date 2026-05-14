const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {

  link.addEventListener('click', function(e){

    e.preventDefault();

    const targetId = this.getAttribute('href');

    document.querySelector(targetId).scrollIntoView({
      behavior:'smooth'
    });

  });

});

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e){

  e.preventDefault();

  alert('Message sent successfully');

  contactForm.reset();

});