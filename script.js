document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const navToggle = document.createElement('button');
    const navMenu = document.querySelector('nav ul');
    const navLinks = document.querySelectorAll('nav a');
    const projectCards = document.querySelectorAll('.project-card');
    const contactForm = document.getElementById('contact-form');
    
    // Crear menú móvil
    function setupMobileMenu() {
      navToggle.innerHTML = `
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      `;
      navToggle.classList.add('nav-toggle');
      navToggle.setAttribute('aria-label', 'Menú de navegación');
      document.querySelector('nav').prepend(navToggle);
      
      navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.setAttribute('aria-expanded', navMenu.classList.contains('active'));
      });
      
      // Cerrar menú al hacer clic en un enlace
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
          }
        });
      });
    }
    
    // Scroll suave
    function setupSmoothScroll() {
      navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          if (this.hash !== "") {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            if (target) {
              window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
              });
            }
          }
        });
      });
    }
    
    // Filtrado de proyectos
    function setupProjectFilter() {
      const filtersContainer = document.createElement('div');
      filtersContainer.className = 'project-filters';
      filtersContainer.innerHTML = `
        <button class="filter-btn active" data-filter="all">Todos</button>
        <button class="filter-btn" data-filter="web">Web</button>
        <button class="filter-btn" data-filter="design">Diseño</button>
        <button class="filter-btn" data-filter="mobile">Móvil</button>
      `;
      document.querySelector('#projects').prepend(filtersContainer);
      
      const filterButtons = document.querySelectorAll('.filter-btn');
      filterButtons.forEach(button => {
        button.addEventListener('click', function() {
          // Actualizar botón activo
          filterButtons.forEach(btn => btn.classList.remove('active'));
          this.classList.add('active');
          
          // Filtrar proyectos
          const filter = this.dataset.filter;
          projectCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });
    }
    
    // Lightbox para imágenes de proyectos
    function setupLightbox() {
      const lightbox = document.createElement('div');
      lightbox.id = 'lightbox';
      
      const lightboxImg = document.createElement('img');
      const lightboxClose = document.createElement('span');
      lightboxClose.className = 'lightbox-close';
      lightboxClose.innerHTML = '&times;';
      lightboxClose.setAttribute('aria-label', 'Cerrar lightbox');
      
      lightbox.appendChild(lightboxImg);
      lightbox.appendChild(lightboxClose);
      document.body.appendChild(lightbox);
      
      // Abrir lightbox
      document.querySelectorAll('.project-card img').forEach(img => {
        img.addEventListener('click', function() {
          lightbox.classList.add('active');
          lightboxImg.src = this.src;
          lightboxImg.alt = this.alt;
          document.body.style.overflow = 'hidden';
        });
      });
      
      // Cerrar lightbox
      lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target === lightboxClose) {
          this.classList.remove('active');
          document.body.style.overflow = 'auto';
        }
      });
      
      // Cerrar con tecla ESC
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
          lightbox.classList.remove('active');
          document.body.style.overflow = 'auto';
        }
      });
    }
    
    // Validación de formulario
    function setupFormValidation() {
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      
      function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message') || document.createElement('span');
        errorMessage.className = 'error-message active';
        errorMessage.textContent = message;
        formGroup.appendChild(errorMessage);
        input.classList.add('error');
      }
      
      function clearError(input) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        if (errorMessage) {
          errorMessage.remove();
        }
        input.classList.remove('error');
      }
      
      function validateName() {
        if (nameInput.value.trim() === '') {
          showError(nameInput, 'Por favor ingresa tu nombre');
          return false;
        }
        clearError(nameInput);
        return true;
      }
      
      function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
          showError(emailInput, 'Por favor ingresa tu email');
          return false;
        } else if (!emailRegex.test(emailInput.value)) {
          showError(emailInput, 'Por favor ingresa un email válido');
          return false;
        }
        clearError(emailInput);
        return true;
      }
      
      function validateMessage() {
        if (messageInput.value.trim() === '') {
          showError(messageInput, 'Por favor ingresa un mensaje');
          return false;
        }
        clearError(messageInput);
        return true;
      }
      
      // Validación en tiempo real
      nameInput.addEventListener('blur', validateName);
      emailInput.addEventListener('blur', validateEmail);
      messageInput.addEventListener('blur', validateMessage);
      
      // Envío del formulario
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
          const submitBtn = this.querySelector('.submit-btn');
          submitBtn.textContent = 'Enviando...';
          submitBtn.disabled = true;
          
          // Simular envío
          setTimeout(() => {
            submitBtn.textContent = '¡Mensaje Enviado!';
            setTimeout(() => {
              submitBtn.textContent = 'Enviar Mensaje';
              submitBtn.disabled = false;
              this.reset();
            }, 2000);
          }, 1500);
        }
      });
    }
    
    // Inicializar todo
    setupMobileMenu();
    setupSmoothScroll();
    setupProjectFilter();
    setupLightbox();
    setupFormValidation();
  });