document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
 
    if (document.body.classList.contains('dark-mode')) {
        this.textContent = 'Cambiar a Tema Claro';
    } else {
        this.textContent = 'Cambiar a Tema Oscuro';
    }
});

$(document).ready(function(){
  
  $("a.nav-link[href^='#']").on('click', function(event) {

  
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;

     
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
        
        window.location.hash = hash;
      });
    }
  });
});


$(document).ready(function(){
  
  $("a.nav-link[href^='#']").on('click', function(event) {

    
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;

      
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
        
        window.location.hash = hash;
      });
    }
  });
});


document.getElementById('habilidades-list').addEventListener('click', function() {
    
    this.style.backgroundColor = '#007bff'; 
    
    this.style.color = 'white';
});


$('#contact-form').on('submit', function(event) {
    let isValid = true;
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    
    const nameInput = $('#name');
    if (nameInput.val().trim() === '') {
        nameInput.addClass('is-invalid');
        isValid = false;
    } else {
        nameInput.removeClass('is-invalid');
    }

    
    const emailInput = $('#email');
    if (!emailPattern.test(emailInput.val())) {
        emailInput.addClass('is-invalid');
        isValid = false;
    } else {
        emailInput.removeClass('is-invalid');
    }

  
    const messageInput = $('#message');
    if (messageInput.val().trim() === '') {
        messageInput.addClass('is-invalid');
        isValid = false;
    } else {
        messageInput.removeClass('is-invalid');
    }

    if (!isValid) {
        
        event.preventDefault(); 
    } else {
       
        alert('Formulario enviado con éxito!');
       
    }
});



